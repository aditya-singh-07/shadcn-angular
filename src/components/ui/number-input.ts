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
  selector: 'ui-number-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberInputComponent),
      multi: true,
    },
  ],
  template: `
    <div [class]="computedClass()">
      @if (variant() === 'default') {
        <button
          type="button"
          (click)="decrement()"
          [disabled]="isDisabled() || value() <= min()"
          aria-label="Decrease value"
          class="inline-flex h-8 w-8 shrink-0 items-center justify-center border-r border-input text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M5 12h14"/></svg>
        </button>
      }
      <input
        type="number"
        [value]="value()"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        [class]="
          'h-8 w-full min-w-0 bg-transparent px-2.5 text-sm tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ' +
          (variant() === 'default' ? 'text-center' : 'text-left')
        "
      />
      @if (variant() === 'default') {
        <button
          type="button"
          (click)="increment()"
          [disabled]="isDisabled() || value() >= max()"
          aria-label="Increase value"
          class="inline-flex h-8 w-8 shrink-0 items-center justify-center border-l border-input text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      } @else {
        <div data-slot="number-input-stepper" class="flex h-full shrink-0 flex-col border-s border-input">
          <button
            type="button"
            (click)="increment()"
            [disabled]="isDisabled() || value() >= max()"
            aria-label="Increase value"
            class="inline-flex h-1/2 w-6 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3"><path d="m18 15-6-6-6 6"/></svg>
          </button>
          <button
            type="button"
            (click)="decrement()"
            [disabled]="isDisabled() || value() <= min()"
            aria-label="Decrease value"
            class="inline-flex h-1/2 w-6 items-center justify-center border-t border-input text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
      }
    </div>
  `,
  host: {
    'data-slot': 'number-input',
    class: 'block',
  },
})
export class NumberInputComponent implements ControlValueAccessor {
  readonly value = model<number>(0);
  readonly min = input<number>(-Infinity);
  readonly max = input<number>(Infinity);
  readonly step = input<number>(1);
  readonly variant = input<'default' | 'stepper'>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn(
      'flex h-8 w-full items-center overflow-hidden rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.class()
    )
  );

  private clamp(val: number): number {
    return Math.min(this.max(), Math.max(this.min(), val));
  }

  increment(): void {
    if (this.isDisabled()) return;
    const next = this.clamp(this.value() + this.step());
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  decrement(): void {
    if (this.isDisabled()) return;
    const next = this.clamp(this.value() - this.step());
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  onInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    const next = this.clamp(Number(raw || 0));
    this.value.set(next);
    this.onChange(next);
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
