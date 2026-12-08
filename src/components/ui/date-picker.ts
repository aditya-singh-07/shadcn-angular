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
import { PopoverComponent } from './popover';
import { CalendarComponent, type DateRange } from './calendar';

@Component({
  selector: 'ui-date-picker',
  standalone: true,
  imports: [PopoverComponent, CalendarComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
  template: `
    <ui-popover [(open)]="open" class="w-auto p-2">
      <button
        uiPopoverTrigger
        type="button"
        [attr.data-open]="open() ? '' : null"
        [disabled]="isDisabled()"
        [class]="triggerClass()"
      >
        <span class="truncate" [class.text-muted-foreground]="!hasValue()">
          {{ formattedDate() }}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="size-4 shrink-0 text-muted-foreground transition-transform duration-150"
          [class.rotate-180]="open()"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <ui-calendar
        [mode]="mode()"
        [months]="resolvedMonths()"
        [value]="value()"
        [range]="range()"
        (valueChange)="onDateSelected($event)"
        (rangeChange)="onRangeSelected($event)"
        class="border-0 p-0"
      />
    </ui-popover>
  `,
  host: {
    'data-slot': 'date-picker',
    class: 'inline-block',
  },
})
export class DatePickerComponent implements ControlValueAccessor {
  readonly mode = input<'single' | 'range'>('single');
  readonly value = model<Date | null>(null);
  readonly range = model<DateRange>({ from: null, to: null });
  readonly months = input<number | undefined>(undefined);
  readonly placeholder = input<string>('Pick a date');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly open = signal(false);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly resolvedMonths = computed(() =>
    this.months() ?? (this.mode() === 'range' ? 2 : 1)
  );

  private onChange: (val: Date | DateRange | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly hasValue = computed(() => {
    if (this.mode() === 'range') {
      return !!this.range().from;
    }
    return !!this.value();
  });

  protected readonly formattedDate = computed(() => {
    if (this.mode() === 'range') {
      const { from, to } = this.range();
      if (!from) return this.placeholder();
      const fmt = (d: Date) =>
        d.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      return to ? `${fmt(from)} - ${fmt(to)}` : `${fmt(from)} - ...`;
    }

    const d = this.value();
    if (!d) return this.placeholder();
    return d.toLocaleDateString('en-US', {
      dateStyle: 'long',
    });
  });

  protected readonly triggerClass = computed(() =>
    cn(
      'flex h-8 w-53 items-center justify-between gap-2 rounded-lg border border-border bg-background px-2.5 py-1 text-sm font-normal transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[open]:bg-muted data-[open]:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 dark:data-[open]:bg-input/50 cursor-pointer',
      this.mode() === 'range' && 'w-64',
      this.class()
    )
  );

  onDateSelected(date: Date | null): void {
    this.value.set(date);
    this.onChange(date);
    this.onTouched();
    this.open.set(false);
  }

  onRangeSelected(next: DateRange): void {
    this.range.set(next);
    this.onChange(next);
    this.onTouched();
    if (next.from && next.to) {
      this.open.set(false);
    }
  }

  writeValue(val: Date | DateRange | null): void {
    if (this.mode() === 'range') {
      const r = (val as DateRange | null) ?? { from: null, to: null };
      this.range.set({ from: r.from ?? null, to: r.to ?? null });
    } else {
      this.value.set((val as Date | null) ?? null);
    }
  }

  registerOnChange(fn: (val: Date | DateRange | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
