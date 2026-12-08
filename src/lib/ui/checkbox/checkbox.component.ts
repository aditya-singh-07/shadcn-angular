import {
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-checkbox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiCheckbox),
      multi: true,
    },
  ],
  template: `
    <button
      type="button"
      role="checkbox"
      data-slot="checkbox"
      [id]="id() || null"
      [attr.aria-checked]="checked() === 'indeterminate' ? 'mixed' : !!checked()"
      [attr.data-checked]="checked() === true ? '' : null"
      [attr.data-indeterminate]="checked() === 'indeterminate' ? '' : null"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (blur)="onTouched()"
      [class]="computedClass()"
    >
      @if (checked() === true) {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M20 6 9 17l-5-5"/></svg>
      } @else if (checked() === 'indeterminate') {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M5 12h14"/></svg>
      }
    </button>
  `,
})
export class UiCheckbox implements ControlValueAccessor {
  readonly id = input<string>('');
  readonly checked = model<boolean | 'indeterminate'>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected onChange: (val: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly computedClass = computed(() => {
    const isChecked = this.checked() === true || this.checked() === 'indeterminate';
    return cn(
      'peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 cursor-pointer',
      isChecked && 'border-primary bg-primary text-primary-foreground dark:bg-primary',
      this.class()
    );
  });

  toggle(): void {
    if (this.isDisabled()) return;
    const next = this.checked() === true ? false : true;
    this.checked.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(val: boolean | 'indeterminate'): void {
    this.checked.set(val ?? false);
  }
  registerOnChange(fn: (val: boolean) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
