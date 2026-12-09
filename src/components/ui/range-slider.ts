import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

export type RangeSliderValue = number | [number, number];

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
    <div class="flex w-full flex-col gap-2" [class.opacity-50]="isDisabled()">
      @if (label()) {
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium">{{ label() }}</span>
          <span class="text-muted-foreground tabular-nums">
            @if (isDual()) {
              {{ dualValue()[0] }} – {{ dualValue()[1] }}
            } @else {
              {{ singleValue() }}
            }
          </span>
        </div>
      }
      <div class="relative flex w-full items-center select-none py-1.5">
        <div data-slot="range-slider-track" class="relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted">
          <div
            data-slot="range-slider-indicator"
            class="absolute h-full rounded-full bg-primary"
            [style.left.%]="isDual() ? startPct() : 0"
            [style.width.%]="isDual() ? endPct() - startPct() : singlePct()"
          ></div>
        </div>

        @if (isDual()) {
          <div
            data-slot="range-slider-thumb"
            class="pointer-events-none absolute block size-4 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow]"
            [style.left.%]="startPct()"
          ></div>
          <div
            data-slot="range-slider-thumb"
            class="pointer-events-none absolute block size-4 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow]"
            [style.left.%]="endPct()"
          ></div>
          <input
            type="range"
            [min]="min()"
            [max]="max()"
            [step]="step()"
            [value]="dualValue()[0]"
            [disabled]="isDisabled()"
            (input)="onStartInput($event)"
            aria-label="Range minimum"
            class="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-grab"
          />
          <input
            type="range"
            [min]="min()"
            [max]="max()"
            [step]="step()"
            [value]="dualValue()[1]"
            [disabled]="isDisabled()"
            (input)="onEndInput($event)"
            aria-label="Range maximum"
            class="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-grab"
          />
        } @else {
          <div
            data-slot="range-slider-thumb"
            class="pointer-events-none absolute block size-4 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow]"
            [style.left.%]="singlePct()"
          ></div>
          <input
            type="range"
            [min]="min()"
            [max]="max()"
            [step]="step()"
            [value]="singleValue()"
            [disabled]="isDisabled()"
            (input)="onSingleInput($event)"
            [attr.aria-label]="label() || 'Slider value'"
            class="absolute inset-0 h-full w-full cursor-grab opacity-0 disabled:cursor-not-allowed"
          />
        }
      </div>
    </div>
  `,
  host: {
    'data-slot': 'range-slider',
    '[class]': 'computedClass()',
  },
})
export class RangeSliderComponent implements ControlValueAccessor {
  readonly value = model<RangeSliderValue>(40);
  readonly label = input<string>('');
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: RangeSliderValue) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDual = computed(() => Array.isArray(this.value()));
  protected readonly singleValue = computed(() => {
    const v = this.value();
    return Array.isArray(v) ? v[0] : Number(v ?? 0);
  });
  protected readonly dualValue = computed<[number, number]>(() => {
    const v = this.value();
    return Array.isArray(v) ? v : [this.min(), Number(v ?? 0)];
  });

  protected readonly singlePct = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.singleValue() - this.min()) / range) * 100));
  });

  protected readonly startPct = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.dualValue()[0] - this.min()) / range) * 100));
  });

  protected readonly endPct = computed(() => {
    const range = this.max() - this.min() || 100;
    return Math.min(100, Math.max(0, ((this.dualValue()[1] - this.min()) / range) * 100));
  });

  protected readonly computedClass = computed(() =>
    cn('relative flex w-full touch-none items-center select-none', this.class())
  );

  onSingleInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  onStartInput(event: Event): void {
    const [, maxVal] = this.dualValue();
    const val = Math.min(Number((event.target as HTMLInputElement).value), maxVal);
    const next: [number, number] = [val, maxVal];
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  onEndInput(event: Event): void {
    const [minVal] = this.dualValue();
    const val = Math.max(Number((event.target as HTMLInputElement).value), minVal);
    const next: [number, number] = [minVal, val];
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(val: RangeSliderValue): void {
    if (Array.isArray(val) && val.length === 2) {
      this.value.set([Number(val[0]), Number(val[1])]);
    } else if (typeof val === 'number') {
      this.value.set(val);
    }
  }

  registerOnChange(fn: (val: RangeSliderValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
