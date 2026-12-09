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

const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'] as const;

@Component({
  selector: 'ui-password-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PasswordInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="flex flex-col gap-1.5">
      <div [class]="computedClass()">
        <input
          [type]="visible() ? 'text' : 'password'"
          [value]="value()"
          [placeholder]="placeholder()"
          [disabled]="isDisabled()"
          (input)="onInput($event)"
          class="h-8 w-full min-w-0 bg-transparent px-2.5 py-1 text-base md:text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="button"
          (click)="visible.set(!visible())"
          [attr.aria-label]="visible() ? 'Hide password' : 'Show password'"
          class="inline-flex h-8 w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
        >
          @if (visible()) {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
          }
        </button>
      </div>
      @if (showStrength() && value().length > 0) {
        <div class="flex items-center gap-1.5">
          <div class="grid flex-1 grid-cols-4 gap-1">
            @for (bar of [1, 2, 3, 4]; track bar) {
              <div
                [class]="'h-1 rounded-full transition-colors ' + (strengthScore() >= bar ? strengthColor() : 'bg-muted')"
              ></div>
            }
          </div>
          <span class="text-xs text-muted-foreground">{{ strengthLabel() }}</span>
        </div>
      }
    </div>
  `,
  host: {
    'data-slot': 'password-input',
    class: 'block',
  },
})
export class PasswordInputComponent implements ControlValueAccessor {
  readonly value = model<string>('');
  readonly placeholder = input<string>('Enter password');
  readonly showStrength = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly visible = signal(false);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn(
      'flex h-8 w-full items-center overflow-hidden rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.class()
    )
  );

  protected readonly strengthScore = computed(() => {
    const v = this.value();
    if (!v) return 0;
    const checks = [
      v.length >= 8,
      /[a-z]/.test(v) && /[A-Z]/.test(v),
      /\d/.test(v),
      /[^A-Za-z0-9]/.test(v),
    ].filter(Boolean).length;
    const score = v.length < 8 ? Math.min(checks, 1) : checks;
    return v.length >= 14 ? Math.min(score + 1, 4) : score;
  });

  protected readonly strengthColor = computed(() => {
    const s = this.strengthScore();
    if (s <= 1) return 'bg-destructive';
    if (s === 2) return 'bg-warning';
    return 'bg-success';
  });

  protected readonly strengthLabel = computed(() => {
    const s = this.strengthScore();
    return STRENGTH_LABELS[Math.min(4, Math.max(0, s))];
  });

  onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(val: string): void {
    this.value.set(val ?? '');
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
