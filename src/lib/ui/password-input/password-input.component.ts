import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-password-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiPasswordInput),
      multi: true,
    },
  ],
  template: `
    <div class="relative flex items-center">
      <input
        [type]="visible() ? 'text' : 'password'"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        (blur)="onTouched()"
        [class]="inputClass()"
      />
      <button
        type="button"
        [attr.aria-label]="visible() ? 'Hide password' : 'Show password'"
        [disabled]="isDisabled()"
        (click)="visible.set(!visible())"
        class="absolute right-2 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
      >
        @if (visible()) {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>
        } @else {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
        }
      </button>
    </div>
    @if (showStrength() && value().length > 0) {
      <div class="mt-2 flex flex-col gap-1">
        <div class="grid grid-cols-4 gap-1">
          @for (bar of [1, 2, 3, 4]; track bar) {
            <div
              class="h-1 rounded-full transition-colors"
              [class]="strengthScore() >= bar ? strengthColor() : 'bg-muted'"
            ></div>
          }
        </div>
        <span class="text-xs text-muted-foreground">{{ strengthLabel() }}</span>
      </div>
    }
  `,
  host: {
    '[attr.data-slot]': '"password-input"',
    class: 'block w-full',
  },
})
export class UiPasswordInput implements ControlValueAccessor {
  readonly placeholder = input<string>('Enter password');
  readonly showStrength = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<string>('');

  protected readonly visible = signal(false);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly inputClass = computed(() =>
    cn(
      'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent py-1 pr-9 pl-2.5 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30',
      this.class(),
    ),
  );

  protected readonly strengthScore = computed(() => {
    const v = this.value();
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    return score;
  });

  protected readonly strengthColor = computed(() => {
    const s = this.strengthScore();
    if (s <= 1) return 'bg-destructive';
    if (s === 2) return 'bg-warning';
    if (s === 3) return 'bg-info';
    return 'bg-success';
  });

  protected readonly strengthLabel = computed(() => {
    const s = this.strengthScore();
    if (s <= 1) return 'Weak password';
    if (s === 2) return 'Fair password';
    if (s === 3) return 'Good password';
    return 'Strong password';
  });

  onInput(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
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
