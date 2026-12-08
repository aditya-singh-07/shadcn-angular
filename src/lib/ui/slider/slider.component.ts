import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-slider',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiSlider),
      multi: true,
    },
  ],
  template: `
    <div class="relative flex w-full touch-none items-center select-none py-1.5">
      <div class="relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted">
        <div
          class="absolute h-full bg-primary transition-all"
          [style.width.%]="percentage()"
        ></div>
      </div>
      <input
        type="range"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        (blur)="onTouched()"
        class="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        [attr.aria-label]="ariaLabel()"
      />
      <div
        class="pointer-events-none absolute size-3.5 -translate-x-1/2 rounded-full border border-ring bg-white shadow-sm ring-ring/50 transition-all"
        [style.left.%]="percentage()"
      ></div>
    </div>
  `,
  host: {
    '[attr.data-slot]': '"slider"',
    '[class]': 'computedClass()',
  },
})
export class UiSlider implements ControlValueAccessor {
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string>('Slider');
  readonly class = input<string>('');
  readonly value = model<number>(50);

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (value: number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly percentage = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.value() - this.min()) / range) * 100));
  });

  protected readonly computedClass = computed(() =>
    cn('relative flex w-full items-center', this.isDisabled() && 'opacity-50', this.class()),
  );

  onInput(event: Event) {
    const val = Number((event.target as HTMLInputElement).value);
    this.value.set(val);
    this.onChange(val);
  }

  writeValue(value: number): void {
    this.value.set(value ?? this.min());
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
