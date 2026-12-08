import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-number-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiNumberInput),
      multi: true,
    },
  ],
  template: `
    <div [class]="containerClass()">
      <button
        type="button"
        aria-label="Decrease"
        [disabled]="isDisabled() || value() <= min()"
        (click)="decrement()"
        class="inline-flex h-full w-8 shrink-0 items-center justify-center border-r border-input text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M5 12h14"/></svg>
      </button>
      <input
        type="number"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        (blur)="onTouched()"
        class="h-full w-full min-w-0 bg-transparent px-2 text-center text-sm tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        aria-label="Increase"
        [disabled]="isDisabled() || value() >= max()"
        (click)="increment()"
        class="inline-flex h-full w-8 shrink-0 items-center justify-center border-l border-input text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
      </button>
    </div>
  `,
  host: {
    '[attr.data-slot]': '"number-input"',
    class: 'inline-block',
  },
})
export class UiNumberInput implements ControlValueAccessor {
  readonly min = input<number>(-Infinity);
  readonly max = input<number>(Infinity);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<number>(0);

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly containerClass = computed(() =>
    cn(
      'flex h-8 w-36 items-center overflow-hidden rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.isDisabled() && 'opacity-50',
      this.class(),
    ),
  );

  private clamp(val: number): number {
    return Math.min(this.max(), Math.max(this.min(), val));
  }

  increment() {
    if (this.isDisabled()) return;
    const next = this.clamp(this.value() + this.step());
    this.value.set(next);
    this.onChange(next);
  }

  decrement() {
    if (this.isDisabled()) return;
    const next = this.clamp(this.value() - this.step());
    this.value.set(next);
    this.onChange(next);
  }

  onInput(e: Event) {
    const num = Number((e.target as HTMLInputElement).value);
    if (!Number.isNaN(num)) {
      const clamped = this.clamp(num);
      this.value.set(clamped);
      this.onChange(clamped);
    }
  }

  writeValue(value: number): void {
    this.value.set(value ?? 0);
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
