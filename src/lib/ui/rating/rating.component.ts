import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-rating',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiRating),
      multi: true,
    },
  ],
  template: `
    <div class="inline-flex items-center gap-1" (mouseleave)="hovered.set(0)">
      @for (star of stars(); track star) {
        <button
          type="button"
          [disabled]="isDisabled() || readonly()"
          (mouseenter)="!readonly() && hovered.set(star)"
          (click)="select(star)"
          [attr.aria-label]="'Rate ' + star + ' out of ' + max()"
          class="inline-flex items-center justify-center rounded-sm transition-transform hover:scale-110 disabled:pointer-events-none cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            [attr.fill]="star <= activeValue() ? 'currentColor' : 'none'"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            [class]="star <= activeValue() ? 'size-4 text-warning' : 'size-4 text-muted-foreground/40'"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      }
    </div>
  `,
  host: {
    '[attr.data-slot]': '"rating"',
    '[class]': 'computedClass()',
  },
})
export class UiRating implements ControlValueAccessor {
  readonly max = input<number>(5);
  readonly readonly = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<number>(0);

  protected readonly hovered = signal(0);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());
  protected readonly activeValue = computed(() => this.hovered() || this.value());
  protected readonly stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));
  protected readonly computedClass = computed(() => cn('inline-flex items-center', this.class()));

  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  select(star: number) {
    if (this.isDisabled() || this.readonly()) return;
    this.value.set(star);
    this.onChange(star);
    this.onTouched();
  }

  writeValue(value: number): void {
    this.value.set(typeof value === 'number' ? value : 0);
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
