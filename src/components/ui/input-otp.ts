import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-input-otp',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputOtpComponent),
      multi: true,
    },
  ],
  template: `
    <div [class]="computedClass()">
      @for (idx of slots(); track idx) {
        <input
          #slotInput
          type="text"
          inputmode="numeric"
          maxlength="1"
          [value]="value().charAt(idx)"
          [disabled]="isDisabled()"
          (input)="onSlotInput(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          class="flex size-9 items-center justify-center border border-input bg-transparent text-center text-sm font-medium transition-all outline-none first:rounded-l-lg last:rounded-r-lg -ml-px first:ml-0 focus:z-10 focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 dark:bg-input/30"
          [attr.aria-label]="'Digit ' + (idx + 1)"
        />
      }
    </div>
  `,
  host: {
    'data-slot': 'input-otp',
    class: 'inline-flex items-center',
  },
})
export class InputOtpComponent implements ControlValueAccessor {
  @ViewChildren('slotInput') slotInputs!: QueryList<ElementRef<HTMLInputElement>>;

  readonly length = input<number>(6);
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly slots = computed(() =>
    Array.from({ length: this.length() }, (_, i) => i)
  );

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('flex items-center', this.class())
  );

  onSlotInput(index: number, event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const char = inputEl.value.slice(-1);
    inputEl.value = char;
    const chars = this.value().split('');
    while (chars.length < this.length()) chars.push('');
    chars[index] = char;
    const next = chars.join('').slice(0, this.length());
    this.value.set(next);
    this.onChange(next);
    this.onTouched();

    if (char && index < this.length() - 1) {
      this.slotInputs.get(index + 1)?.nativeElement.focus();
    }
  }

  onKeyDown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.value()[index] && index > 0) {
      this.slotInputs.get(index - 1)?.nativeElement.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      this.slotInputs.get(index - 1)?.nativeElement.focus();
    } else if (event.key === 'ArrowRight' && index < this.length() - 1) {
      this.slotInputs.get(index + 1)?.nativeElement.focus();
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pasted = (event.clipboardData?.getData('text') ?? '')
      .replace(/\s+/g, '')
      .slice(0, this.length());
    if (!pasted) return;
    this.value.set(pasted);
    this.onChange(pasted);
    this.onTouched();
    const focusIdx = Math.min(pasted.length, this.length() - 1);
    this.slotInputs.get(focusIdx)?.nativeElement.focus();
  }

  writeValue(val: string): void {
    this.value.set((val ?? '').slice(0, this.length()));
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
