import {
  Component,
  Directive,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-radio-group, [uiRadioGroup]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupDirective),
      multi: true,
    },
  ],
  host: {
    role: 'radiogroup',
    'data-slot': 'radio-group',
    '[class]': 'computedClass()',
  },
})
export class RadioGroupDirective implements ControlValueAccessor {
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('grid w-full gap-2', this.class())
  );

  select(val: string): void {
    if (this.isDisabled()) return;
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

@Component({
  selector: 'ui-radio-group-item',
  standalone: true,
  template: `
    <button
      type="button"
      role="radio"
      data-slot="radio-group-item"
      [id]="id()"
      [attr.aria-checked]="isChecked()"
      [attr.data-checked]="isChecked() ? '' : null"
      [disabled]="group.isDisabled() || disabled()"
      [class]="computedClass()"
      (click)="group.select(value())"
    >
      @if (isChecked()) {
        <span
          data-slot="radio-group-indicator"
          class="flex size-4 items-center justify-center"
        >
          <span class="size-2 rounded-full bg-primary-foreground animate-in zoom-in-75 fade-in-0 duration-100"></span>
        </span>
      }
    </button>
  `,
  host: {
    class: 'inline-flex items-center',
  },
})
export class RadioGroupItemComponent {
  protected readonly group = inject(RadioGroupDirective);
  readonly id = input<string | undefined>(undefined);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly isChecked = computed(
    () => this.group.value() === this.value()
  );

  protected readonly computedClass = computed(() =>
    cn(
      'group/radio-group-item relative flex aspect-square size-4 shrink-0 rounded-full border border-input text-primary outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground dark:data-[checked]:bg-primary cursor-pointer',
      this.class()
    )
  );
}
