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

export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  template: `
    <button
      #triggerBtn
      type="button"
      role="combobox"
      data-slot="select-trigger"
      [attr.aria-expanded]="open()"
      [disabled]="isDisabled()"
      [class]="triggerClass()"
      (click)="toggle()"
    >
      <span class="truncate" [class.text-muted-foreground]="!selectedOption()">
        {{ selectedOption()?.label ?? placeholder() }}
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="size-4 shrink-0 text-muted-foreground transition-transform duration-150"
        [class.rotate-180]="open()"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <ng-template #selectTpl>
      <div
        role="listbox"
        data-slot="select-content"
        class="z-50 min-w-[var(--select-width,12rem)] overflow-y-auto max-h-60 rounded-xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100"
        [style.width.px]="triggerWidth()"
      >
        @for (opt of options(); track opt.value) {
          <button
            type="button"
            role="option"
            [attr.aria-selected]="value() === opt.value"
            [disabled]="opt.disabled"
            (click)="selectOption(opt)"
            class="relative flex w-full cursor-pointer items-center justify-between rounded-md py-1.5 pr-8 pl-2 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            <span class="truncate">{{ opt.label }}</span>
            @if (value() === opt.value) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="absolute right-2 size-4"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            }
          </button>
        }
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'select',
    class: 'block',
  },
})
export class SelectComponent<T = string> implements ControlValueAccessor, OnDestroy {
  @ViewChild('triggerBtn', { static: true }) triggerBtn!: ElementRef<HTMLElement>;
  @ViewChild('selectTpl', { static: true }) selectTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly options = input<SelectOption<T>[]>([]);
  readonly value = model<T | null>(null);
  readonly placeholder = input<string>('Select an option...');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly open = signal(false);
  protected readonly triggerWidth = signal(200);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly selectedOption = computed(() =>
    this.options().find((o) => o.value === this.value())
  );

  private onChange: (val: T | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly triggerClass = computed(() =>
    cn(
      'flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 dark:hover:bg-input/50 cursor-pointer',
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
    this.triggerWidth.set(this.triggerBtn.nativeElement.offsetWidth || 200);
    this.open.update((v) => !v);
  }

  selectOption(opt: SelectOption<T>): void {
    if (opt.disabled) return;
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

    this.overlayRef.attach(new TemplatePortal(this.selectTpl, this.vcr));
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
