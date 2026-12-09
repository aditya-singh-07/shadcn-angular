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
  selector: 'ui-rating',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RatingComponent),
      multi: true,
    },
  ],
  template: `
    <div
      role="radiogroup"
      [attr.data-size]="size()"
      [attr.data-disabled]="isDisabled() ? '' : null"
      [attr.data-readonly]="readonly() ? '' : null"
      [class]="computedClass()"
      (mouseleave)="hovered.set(0)"
    >
      @for (star of stars(); track star) {
        <div
          class="text-warning relative inline-flex size-(--rating-size) shrink-0 rounded-sm transition-transform"
          [class.scale-110]="!readonly() && !isDisabled() && hovered() >= star"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="fill-muted text-muted-foreground/40 pointer-events-none size-full"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-y-0 inset-s-0 overflow-hidden"
            [style.width.%]="fillPercent(star)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-(--rating-size) max-w-none"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </span>
          @if (step() === 0.5) {
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="value() === star - 0.5"
              [attr.aria-label]="(star - 0.5) + ' stars'"
              [disabled]="isDisabled() || readonly()"
              (mouseenter)="!readonly() && hovered.set(star - 0.5)"
              (click)="select(star - 0.5)"
              class="absolute inset-y-0 left-0 w-1/2 cursor-pointer rounded-l-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default"
            ></button>
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="value() === star"
              [attr.aria-label]="star + ' star' + (star > 1 ? 's' : '')"
              [disabled]="isDisabled() || readonly()"
              (mouseenter)="!readonly() && hovered.set(star)"
              (click)="select(star)"
              class="absolute inset-y-0 right-0 w-1/2 cursor-pointer rounded-r-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default"
            ></button>
          } @else {
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="value() === star"
              [attr.aria-label]="star + ' star' + (star > 1 ? 's' : '')"
              [disabled]="isDisabled() || readonly()"
              (mouseenter)="!readonly() && hovered.set(star)"
              (click)="select(star)"
              class="absolute inset-0 cursor-pointer rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default"
            ></button>
          }
        </div>
      }
    </div>
  `,
  host: {
    'data-slot': 'rating',
    class: 'inline-flex items-center',
  },
})
export class RatingComponent implements ControlValueAccessor {
  readonly value = model<number>(0);
  readonly max = input<number>(5);
  readonly step = input<0.5 | 1>(0.5);
  readonly size = input<'sm' | 'default' | 'lg'>('default');
  readonly readonly = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly hovered = signal(0);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly stars = computed(() =>
    Array.from({ length: this.max() }, (_, i) => i + 1)
  );

  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() => {
    const s = this.size();
    const sizeCls =
      s === 'sm'
        ? 'gap-0.5 [--rating-size:--spacing(4)]'
        : s === 'lg'
          ? 'gap-1 [--rating-size:--spacing(7)]'
          : 'gap-1 [--rating-size:--spacing(5)]';
    return cn('group/rating inline-flex items-center data-disabled:opacity-50', sizeCls, this.class());
  });

  protected fillPercent(star: number): number {
    const active = this.hovered() || this.value();
    const diff = active - (star - 1);
    if (diff >= 1) return 100;
    if (diff <= 0) return 0;
    return Math.round(diff * 100);
  }

  select(val: number): void {
    if (this.isDisabled() || this.readonly()) return;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(val: number): void {
    this.value.set(Number(val ?? 0));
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
