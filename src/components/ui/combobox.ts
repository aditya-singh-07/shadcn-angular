import {
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

export interface ComboboxOption<T = string> {
  value: T;
  label: string;
}

@Component({
  selector: 'ui-combobox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ComboboxComponent),
      multi: true,
    },
  ],
  template: `
    <button
      #triggerBtn
      type="button"
      role="combobox"
      [attr.aria-expanded]="open()"
      [disabled]="isDisabled()"
      [class]="triggerClass()"
      (click)="toggle()"
    >
      <span class="truncate" [class.text-muted-foreground]="!selectedOption()">
        {{ selectedOption()?.label ?? placeholder() }}
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 shrink-0 text-muted-foreground"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
    </button>

    <ng-template #comboTpl>
      <div
        class="z-50 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100"
        [style.width.px]="triggerWidth()"
      >
        <div class="flex items-center border-b px-2.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-2 size-4 shrink-0 text-muted-foreground"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="text"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
            [placeholder]="searchPlaceholder()"
            class="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div class="max-h-52 overflow-y-auto p-1">
          @for (opt of filteredOptions(); track opt.value) {
            <button
              type="button"
              (click)="selectOption(opt)"
              class="relative flex w-full cursor-pointer items-center justify-between rounded-md py-1.5 pr-8 pl-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
            >
              <span class="truncate">{{ opt.label }}</span>
              @if (value() === opt.value) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="absolute right-2 size-4"><path d="M20 6 9 17l-5-5"/></svg>
              }
            </button>
          } @empty {
            <div class="py-4 text-center text-xs text-muted-foreground">
              No results found.
            </div>
          }
        </div>
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'combobox',
    class: 'block',
  },
})
export class ComboboxComponent<T = string> implements ControlValueAccessor, OnDestroy {
  @ViewChild('triggerBtn', { static: true }) triggerBtn!: ElementRef<HTMLElement>;
  @ViewChild('comboTpl', { static: true }) comboTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly options = input<ComboboxOption<T>[]>([]);
  readonly value = model<T | null>(null);
  readonly placeholder = input<string>('Select item...');
  readonly searchPlaceholder = input<string>('Search...');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly triggerWidth = signal(220);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly selectedOption = computed(() =>
    this.options().find((o) => o.value === this.value())
  );

  protected readonly filteredOptions = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.options();
    return this.options().filter((o) => o.label.toLowerCase().includes(q));
  });

  private onChange: (val: T | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly triggerClass = computed(() =>
    cn(
      'flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 cursor-pointer',
      this.class()
    )
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.attachOverlay();
      } else {
        this.detachOverlay();
      }
    });
  }

  toggle(): void {
    if (this.isDisabled()) return;
    this.triggerWidth.set(this.triggerBtn.nativeElement.offsetWidth || 220);
    this.query.set('');
    this.open.update((v) => !v);
  }

  selectOption(opt: ComboboxOption<T>): void {
    this.value.set(opt.value);
    this.onChange(opt.value);
    this.onTouched();
    this.open.set(false);
  }

  private attachOverlay(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.triggerBtn)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });
    this.overlayRef.attach(new TemplatePortal(this.comboTpl, this.vcr));
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  writeValue(val: T | null): void {
    this.value.set(val ?? null);
  }
  registerOnChange(fn: (val: T | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
  ngOnDestroy(): void {
    this.detachOverlay();
  }
}
