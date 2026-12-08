import { Component, computed, forwardRef, inject, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-radio-group',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiRadioGroup),
      multi: true,
    },
  ],
  template: `<ng-content />`,
  host: {
    role: 'radiogroup',
    '[attr.data-slot]': '"radio-group"',
    '[class]': 'computedClass()',
  },
})
export class UiRadioGroup implements ControlValueAccessor {
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('grid w-full gap-2', this.class()),
  );

  select(val: string) {
    if (this.isDisabled()) return;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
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

@Component({
  selector: 'ui-radio-group-item',
  standalone: true,
  template: `
    <button
      type="button"
      role="radio"
      [id]="id() || null"
      [attr.aria-checked]="isSelected()"
      [attr.data-checked]="isSelected() ? '' : null"
      [disabled]="isItemDisabled()"
      (click)="onSelect()"
      [class]="buttonClass()"
    >
      @if (isSelected()) {
        <span class="flex size-2 rounded-full bg-primary-foreground dark:bg-primary-foreground"></span>
      }
    </button>
  `,
  host: {
    '[attr.data-slot]': '"radio-group-item"',
    class: 'inline-flex items-center',
  },
})
export class UiRadioGroupItem {
  private readonly group = inject(UiRadioGroup);
  readonly value = input.required<string>();
  readonly id = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly isSelected = computed(() => this.group.value() === this.value());
  protected readonly isItemDisabled = computed(() => this.disabled() || this.group.isDisabled());

  protected readonly buttonClass = computed(() =>
    cn(
      'relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border border-input outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 cursor-pointer',
      this.isSelected() && 'border-primary bg-primary text-primary-foreground dark:bg-primary',
      this.class(),
    ),
  );

  onSelect() {
    if (!this.isItemDisabled()) {
      this.group.select(this.value());
    }
  }
}
