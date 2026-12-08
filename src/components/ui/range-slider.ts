import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-range-slider',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RangeSliderComponent),
      multi: true,
    },
  ],
  template: `
    <div class="relative flex w-full items-center select-none py-2" [class.opacity-50]="isDisabled()">
      <div class="relative h-1 w-full grow overflow-hidden rounded-full bg-muted">
        <div
          class="absolute h-full bg-primary"
          [style.left.%]="startPct()"
          [style.width.%]="endPct() - startPct()"
        ></div>
      </div>
      <div
        class="pointer-events-none absolute block size-3 -translate-x-1/2 rounded-full border border-ring bg-white ring-ring/50"
        [style.left.%]="startPct()"
      ></div>
      <div
        class="pointer-events-none absolute block size-3 -translate-x-1/2 rounded-full border border-ring bg-white ring-ring/50"
        [style.left.%]="endPct()"
      ></div>
      <input
        type="range"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()[0]"
        [disabled]="isDisabled()"
        (input)="onStartInput($event)"
        aria-label="Range minimum"
        class="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer"
      />
      <input
        type="range"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()[1]"
        [disabled]="isDisabled()"
        (input)="onEndInput($event)"
        aria-label="Range maximum"
        class="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer"
      />
    </div>
  `,
  host: {
    'data-slot': 'range-slider',
    '[class]': 'computedClass()',
  },
})
export class RangeSliderComponent implements ControlValueAccessor {
  readonly value = model<[number, number]>([25, 75]);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: [number, number]) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly startPct = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.value()[0] - this.min()) / range) * 100));
  });

  protected readonly endPct = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.value()[1] - this.min()) / range) * 100));
  });

  protected readonly computedClass = computed(() =>
    cn('relative flex w-full touch-none items-center select-none', this.class())
  );

  onStartInput(event: Event): void {
    const val = Math.min(Number((event.target as HTMLInputElement).value), this.value()[1]);
    const next: [number, number] = [val, this.value()[1]];
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  onEndInput(event: Event): void {
    const val = Math.max(Number((event.target as HTMLInputElement).value), this.value()[0]);
    const next: [number, number] = [this.value()[0], val];
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(val: [number, number]): void {
    if (Array.isArray(val) && val.length === 2) {
      this.value.set([Number(val[0]), Number(val[1])]);
    }
  }
  registerOnChange(fn: (val: [number, number]) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
