import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-mask-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaskInputComponent),
      multi: true,
    },
  ],
  template: `
    <input
      type="text"
      data-slot="mask-input"
      [value]="value()"
      [placeholder]="placeholder() || mask()"
      [disabled]="isDisabled()"
      (input)="onInput($event)"
      [class]="computedClass()"
    />
  `,
  host: {
    class: 'block w-full',
  },
})
export class MaskInputComponent implements ControlValueAccessor {
  readonly mask = input<string>('(###) ###-####');
  readonly value = model<string>('');
  readonly placeholder = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn(
      'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base tabular-nums transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
      this.class()
    )
  );

  private applyMask(raw: string): string {
    const digits = raw.replace(/\D/g, '');
    const pattern = this.mask();
    let out = '';
    let di = 0;
    for (let i = 0; i < pattern.length && di < digits.length; i++) {
      if (pattern[i] === '#') {
        out += digits[di++];
      } else {
        out += pattern[i];
      }
    }
    return out;
  }

  onInput(ev: Event): void {
    const el = ev.target as HTMLInputElement;
    const masked = this.applyMask(el.value);
    el.value = masked;
    this.value.set(masked);
    this.onChange(masked);
    this.onTouched();
  }

  writeValue(val: string): void {
    this.value.set(val ? this.applyMask(val) : '');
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
