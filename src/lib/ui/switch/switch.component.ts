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
  selector: 'ui-switch',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiSwitch),
      multi: true,
    },
  ],
  template: `
    <button
      type="button"
      role="switch"
      data-slot="switch"
      [id]="id() || null"
      [attr.data-size]="size()"
      [attr.aria-checked]="checked()"
      [attr.data-checked]="checked() ? '' : null"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (blur)="onTouched()"
      [class]="trackClass()"
    >
      <span data-slot="switch-thumb" [class]="thumbClass()"></span>
    </button>
  `,
})
export class UiSwitch implements ControlValueAccessor {
  readonly id = input<string>('');
  readonly size = input<'sm' | 'default'>('default');
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected onChange: (val: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly trackClass = computed(() =>
    cn(
      'peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
      this.size() === 'default' ? 'h-[18.4px] w-[32px]' : 'h-[14px] w-[24px]',
      this.checked() ? 'bg-primary' : 'bg-input dark:bg-input/80',
      this.class()
    )
  );

  protected readonly thumbClass = computed(() =>
    cn(
      'pointer-events-none block rounded-full bg-background ring-0 transition-transform',
      this.size() === 'default' ? 'size-4' : 'size-3',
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

  writeValue(val: boolean): void {
    this.checked.set(!!val);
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
