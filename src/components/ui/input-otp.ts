import {
  Component,
  Directive,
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

@Directive({
  selector: 'ui-input-otp-group, [uiInputOtpGroup]',
  standalone: true,
  host: {
    'data-slot': 'input-otp-group',
    '[class]': 'computedClass()',
  },
})
export class InputOtpGroupDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex items-center rounded-lg', this.class())
  );
}

@Component({
  selector: 'ui-input-otp-separator',
  standalone: true,
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M5 12h14"/></svg>
  `,
  host: {
    role: 'separator',
    'data-slot': 'input-otp-separator',
    class: 'flex items-center px-1 text-muted-foreground',
  },
})
export class InputOtpSeparatorComponent {}

@Component({
  selector: 'ui-input-otp',
  standalone: true,
  imports: [InputOtpSeparatorComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputOtpComponent),
      multi: true,
    },
  ],
  template: `
    <div [class]="computedClass()">
      <div data-slot="input-otp-group" class="flex items-center rounded-lg">
        @for (idx of firstGroup(); track idx) {
          <div
            data-slot="input-otp-slot"
            [attr.data-active]="activeIndex() === idx"
            (click)="focusSlot(idx)"
            class="relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 dark:bg-input/30"
          >
            <input
              #slotInput
              type="text"
              inputmode="numeric"
              maxlength="1"
              spellcheck="false"
              [value]="value().charAt(idx)"
              [disabled]="isDisabled()"
              (focus)="activeIndex.set(idx)"
              (blur)="onSlotBlur(idx)"
              (input)="onSlotInput(idx, $event)"
              (keydown)="onKeyDown(idx, $event)"
              (paste)="onPaste($event)"
              class="absolute inset-0 size-full bg-transparent text-center text-sm font-medium text-foreground caret-transparent outline-none disabled:cursor-not-allowed disabled:opacity-50"
              [attr.aria-label]="'Digit ' + (idx + 1)"
            />
            @if (activeIndex() === idx && !value().charAt(idx)) {
              <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div class="h-4 w-px animate-caret-blink bg-foreground"></div>
              </div>
            }
          </div>
        }
      </div>

      @if (separator() && secondGroup().length) {
        <ui-input-otp-separator />
        <div data-slot="input-otp-group" class="flex items-center rounded-lg">
          @for (idx of secondGroup(); track idx) {
            <div
              data-slot="input-otp-slot"
              [attr.data-active]="activeIndex() === idx"
              (click)="focusSlot(idx)"
              class="relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 dark:bg-input/30"
            >
              <input
                #slotInput
                type="text"
                inputmode="numeric"
                maxlength="1"
                spellcheck="false"
                [value]="value().charAt(idx)"
                [disabled]="isDisabled()"
                (focus)="activeIndex.set(idx)"
                (blur)="onSlotBlur(idx)"
                (input)="onSlotInput(idx, $event)"
                (keydown)="onKeyDown(idx, $event)"
                (paste)="onPaste($event)"
                class="absolute inset-0 size-full bg-transparent text-center text-sm font-medium text-foreground caret-transparent outline-none disabled:cursor-not-allowed disabled:opacity-50"
                [attr.aria-label]="'Digit ' + (idx + 1)"
              />
              @if (activeIndex() === idx && !value().charAt(idx)) {
                <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div class="h-4 w-px animate-caret-blink bg-foreground"></div>
                </div>
              }
            </div>
          }
        </div>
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
  readonly separator = input<boolean>(false);
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly activeIndex = signal<number | null>(null);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly slots = computed(() =>
    Array.from({ length: this.length() }, (_, i) => i)
  );

  protected readonly firstGroup = computed(() => {
    const all = this.slots();
    if (!this.separator()) return all;
    return all.slice(0, Math.ceil(all.length / 2));
  });

  protected readonly secondGroup = computed(() => {
    const all = this.slots();
    if (!this.separator()) return [];
    return all.slice(Math.ceil(all.length / 2));
  });

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('flex items-center gap-1 has-[input:disabled]:opacity-50', this.class())
  );

  focusSlot(idx: number): void {
    this.slotInputs.get(idx)?.nativeElement.focus();
  }

  onSlotBlur(idx: number): void {
    if (this.activeIndex() === idx) {
      this.activeIndex.set(null);
    }
  }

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
