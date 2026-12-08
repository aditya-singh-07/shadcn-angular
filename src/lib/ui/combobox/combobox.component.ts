import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  Component,
  ElementRef,
  TemplateRef,
  ViewContainerRef,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

export interface ComboboxOption {
  label: string;
  value: string;
}

@Component({
  selector: 'ui-combobox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiCombobox),
      multi: true,
    },
  ],
  template: `
    <button
      #triggerBtn
      type="button"
      role="combobox"
      [attr.aria-expanded]="open()"
      (click)="toggle()"
      [class]="triggerClass()"
    >
      <span class="truncate" [class.text-muted-foreground]="!selectedLabel()">
        {{ selectedLabel() || placeholder() }}
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 text-muted-foreground"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
    </button>

    <ng-template #panelTpl>
      <div
        [style.width.px]="triggerWidth()"
        class="z-50 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100"
      >
        <div class="flex items-center border-b px-2.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 size-4 shrink-0 text-muted-foreground"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="text"
            [placeholder]="searchPlaceholder()"
            [value]="query()"
            (input)="onSearch($event)"
            class="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div class="max-h-56 overflow-y-auto p-1">
          @for (opt of filteredOptions(); track opt.value) {
            <button
              type="button"
              (click)="selectOption(opt)"
              class="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              [class.bg-accent]="value() === opt.value"
            >
              <span class="truncate">{{ opt.label }}</span>
              @if (value() === opt.value) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0"><path d="M20 6 9 17l-5-5"/></svg>
              }
            </button>
          } @empty {
            <div class="py-4 text-center text-xs text-muted-foreground">{{ emptyText() }}</div>
          }
        </div>
      </div>
    </ng-template>
  `,
  host: { '[attr.data-slot]': '"combobox"', class: 'inline-block w-full' },
})
export class UiCombobox implements ControlValueAccessor {
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly triggerBtn = viewChild.required<ElementRef<HTMLButtonElement>>('triggerBtn');
  private readonly panelTpl = viewChild.required<TemplateRef<unknown>>('panelTpl');

  readonly options = input<ComboboxOption[]>([]);
  readonly placeholder = input<string>('Select option...');
  readonly searchPlaceholder = input<string>('Search...');
  readonly emptyText = input<string>('No results found.');
  readonly class = input<string>('');
  readonly value = model<string>('');

  readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly triggerWidth = signal(220);
  private overlayRef: OverlayRef | null = null;
  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly selectedLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label ?? '',
  );

  protected readonly filteredOptions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.options();
    return this.options().filter((o) => o.label.toLowerCase().includes(q));
  });

  protected readonly triggerClass = computed(() =>
    cn(
      'flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 cursor-pointer',
      this.class(),
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.open()) this.attach();
      else this.detach();
      onCleanup(() => this.detach());
    });
  }

  toggle() {
    this.open.update((v) => !v);
  }

  onSearch(e: Event) {
    this.query.set((e.target as HTMLInputElement).value);
  }

  selectOption(opt: ComboboxOption) {
    this.value.set(opt.value);
    this.onChange(opt.value);
    this.onTouched();
    this.open.set(false);
  }

  private attach() {
    if (this.overlayRef) return;
    const btnEl = this.triggerBtn().nativeElement;
    this.triggerWidth.set(Math.max(200, btnEl.getBoundingClientRect().width));
    this.query.set('');

    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(btnEl)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.attach(new TemplatePortal(this.panelTpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }
  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
