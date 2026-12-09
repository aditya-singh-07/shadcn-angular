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

@Component({
  selector: 'ui-switch',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwitchComponent),
      multi: true,
    },
  ],
  template: `
    <button
      type="button"
      role="switch"
      data-slot="switch"
      [id]="id()"
      [attr.aria-checked]="checked()"
      [attr.data-size]="size()"
      [attr.data-checked]="checked() ? '' : null"
      [attr.data-unchecked]="!checked() ? '' : null"
      [disabled]="isDisabled()"
      [class]="computedClass()"
      (click)="toggle()"
    >
      <span
        data-slot="switch-thumb"
        [class]="thumbClass()"
      ></span>
    </button>
  `,
  host: {
    class: 'inline-flex items-center',
  },
})
export class SwitchComponent implements ControlValueAccessor {
  readonly id = input<string | undefined>(undefined);
  readonly checked = model<boolean>(false);
  readonly size = input<'sm' | 'default'>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn(
      'peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] data-[checked]:bg-primary data-[unchecked]:bg-input dark:data-[unchecked]:bg-input/80 cursor-pointer',
      this.class()
    )
  );

  protected readonly thumbClass = computed(() =>
    cn(
      'pointer-events-none block rounded-full bg-background ring-0 transition-transform',
      this.size() === 'sm' ? 'size-3' : 'size-4',
      this.checked()
        ? 'translate-x-[calc(100%-2px)] dark:bg-primary-foreground'
        : 'translate-x-0 dark:bg-foreground'
    )
  );

  toggle(): void {
    if (this.isDisabled()) return;
    const next = !this.checked();
    this.checked.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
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
