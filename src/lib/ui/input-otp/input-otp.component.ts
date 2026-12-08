import { Component, ElementRef, QueryList, ViewChildren, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-input-otp',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiInputOtp),
      multi: true,
    },
  ],
  template: `
    <div [class]="containerClass()">
      @for (idx of indices(); track idx) {
        <input
          #slotInput
          type="text"
          inputmode="numeric"
          maxlength="1"
          [value]="charAt(idx)"
          [disabled]="isDisabled()"
          (input)="onSlotInput(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          (blur)="onTouched()"
          class="flex size-9 items-center justify-center border-y border-r border-input bg-transparent text-center text-sm font-medium transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg focus:z-10 focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 dark:bg-input/30"
          [attr.aria-label]="'Digit ' + (idx + 1)"
        />
      }
    </div>
  `,
  host: {
    '[attr.data-slot]': '"input-otp"',
    class: 'inline-flex',
  },
})
export class UiInputOtp implements ControlValueAccessor {
  @ViewChildren('slotInput') private slotInputs!: QueryList<ElementRef<HTMLInputElement>>;

  readonly length = input<number>(6);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());
  protected readonly indices = computed(() => Array.from({ length: this.length() }, (_, i) => i));

  private onChange: (val: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly containerClass = computed(() =>
    cn('flex items-center', this.class()),
  );

  charAt(idx: number): string {
    return this.value()[idx] ?? '';
  }

  onSlotInput(idx: number, event: Event) {
    const inputEl = event.target as HTMLInputElement;
    const ch = inputEl.value.slice(-1);
    const chars = this.value().padEnd(this.length(), ' ').split('');
    chars[idx] = ch || ' ';
    const next = chars.join('').trimEnd();
    this.value.set(next);
    this.onChange(next);
    if (ch && idx < this.length() - 1) {
      this.slotInputs.get(idx + 1)?.nativeElement.focus();
    }
  }

  onKeyDown(idx: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.charAt(idx) && idx > 0) {
      this.slotInputs.get(idx - 1)?.nativeElement.focus();
    }
  }

  onPaste(event: ClipboardEvent) {
    event.preventDefault();
    const pasted = (event.clipboardData?.getData('text') ?? '').slice(0, this.length());
    this.value.set(pasted);
    this.onChange(pasted);
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
