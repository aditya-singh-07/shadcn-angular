import {
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-slider',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SliderComponent),
      multi: true,
    },
  ],
  template: `
    <div class="relative flex w-full items-center select-none" [class.opacity-50]="isDisabled()">
      <div class="relative h-1 w-full grow overflow-hidden rounded-full bg-muted">
        <div
          class="absolute h-full bg-primary"
          [style.width.%]="percentage()"
        ></div>
      </div>
      <div
        class="pointer-events-none absolute block size-3 -translate-x-1/2 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none hover:ring-3 focus-visible:ring-3"
        [style.left.%]="percentage()"
      ></div>
      <input
        type="range"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        class="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        [attr.aria-label]="ariaLabel()"
      />
    </div>
  `,
  host: {
    'data-slot': 'slider',
    '[class]': 'computedClass()',
  },
})
export class SliderComponent implements ControlValueAccessor {
  readonly value = model<number>(0);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string>('Slider');
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly percentage = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.value() - this.min()) / range) * 100));
  });

  protected readonly computedClass = computed(() =>
    cn('relative flex w-full touch-none items-center select-none py-2', this.class())
  );

  onInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(val: number): void {
    this.value.set(Number(val ?? 0));
  }

  registerOnChange(fn: (val: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
