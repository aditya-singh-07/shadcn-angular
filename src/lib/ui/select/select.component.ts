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

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiSelect),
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
      (click)="toggle()"
      (blur)="onTouched()"
      [class]="triggerClass()"
    >
      <span class="truncate" [class.text-muted-foreground]="!selectedLabel()">
        {{ selectedLabel() || placeholder() }}
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 text-muted-foreground"><path d="m6 9 6 6 6-6"/></svg>
    </button>

    <ng-template #optionsTpl>
      <div
        role="listbox"
        [style.min-width.px]="triggerWidth()"
        class="z-50 max-h-60 overflow-y-auto rounded-xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100"
      >
        @for (opt of options(); track opt.value) {
          <button
            type="button"
            role="option"
            [attr.aria-selected]="value() === opt.value"
            [disabled]="opt.disabled"
            (click)="selectOption(opt)"
            class="relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
            [class.bg-accent]="value() === opt.value"
          >
            <span class="truncate">{{ opt.label }}</span>
            @if (value() === opt.value) {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0"><path d="M20 6 9 17l-5-5"/></svg>
            }
          </button>
        }
      </div>
    </ng-template>
  `,
  host: { '[attr.data-slot]': '"select"', class: 'inline-block w-full' },
})
export class UiSelect implements ControlValueAccessor {
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly triggerBtn = viewChild.required<ElementRef<HTMLButtonElement>>('triggerBtn');
  private readonly optionsTpl = viewChild.required<TemplateRef<unknown>>('optionsTpl');

  readonly options = input<SelectOption[]>([]);
  readonly placeholder = input<string>('Select an option');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<string>('');

  readonly open = signal(false);
  protected readonly triggerWidth = signal(180);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private overlayRef: OverlayRef | null = null;
  private onChange: (val: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly selectedLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label ?? '',
  );

  protected readonly triggerClass = computed(() =>
    cn(
      'flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm whitespace-nowrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 cursor-pointer',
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
    if (!this.isDisabled()) {
      this.open.update((v) => !v);
    }
  }

  selectOption(opt: SelectOption) {
    if (opt.disabled) return;
    this.value.set(opt.value);
    this.onChange(opt.value);
    this.open.set(false);
  }

  private attach() {
    if (this.overlayRef) return;
    const btnEl = this.triggerBtn().nativeElement;
    this.triggerWidth.set(btnEl.getBoundingClientRect().width);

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
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.open.set(false);
    });
    this.overlayRef.attach(new TemplatePortal(this.optionsTpl(), this.vcr));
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
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
