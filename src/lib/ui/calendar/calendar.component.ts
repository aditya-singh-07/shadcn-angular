import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-calendar',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiCalendar),
      multi: true,
    },
  ],
  template: `
    <div [class]="computedClass()">
      <div class="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          (click)="prevMonth()"
          class="inline-flex size-7 items-center justify-center rounded-md border border-border hover:bg-muted cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="text-sm font-medium">{{ monthLabel() }}</div>
        <button
          type="button"
          aria-label="Next month"
          (click)="nextMonth()"
          class="inline-flex size-7 items-center justify-center rounded-md border border-border hover:bg-muted cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-1">
        @for (d of weekdays; track d) {
          <div class="py-1 font-medium">{{ d }}</div>
        }
      </div>
      <div class="grid grid-cols-7 gap-1">
        @for (cell of cells(); track $index) {
          @if (cell) {
            <button
              type="button"
              (click)="selectDate(cell)"
              [class]="dayClass(cell)"
            >
              {{ cell.getDate() }}
            </button>
          } @else {
            <div></div>
          }
        }
      </div>
    </div>
  `,
})
export class UiCalendar implements ControlValueAccessor {
  readonly value = model<Date | null>(null);
  readonly class = input<string>('');

  protected readonly viewDate = signal(new Date());
  protected readonly weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  private onChange: (val: Date | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('w-64 rounded-xl border border-border bg-card p-3 text-card-foreground', this.class()),
  );

  protected readonly monthLabel = computed(() =>
    this.viewDate().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  );

  protected readonly cells = computed(() => {
    const d = this.viewDate();
    const year = d.getFullYear();
    const month = d.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: (Date | null)[] = Array.from({ length: firstDay }, () => null);
    for (let day = 1; day <= daysInMonth; day++) {
      result.push(new Date(year, month, day));
    }
    return result;
  });

  prevMonth() {
    const d = this.viewDate();
    this.viewDate.set(new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  nextMonth() {
    const d = this.viewDate();
    this.viewDate.set(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }

  selectDate(date: Date) {
    this.value.set(date);
    this.onChange(date);
    this.onTouched();
  }

  dayClass(date: Date) {
    const sel = this.value();
    const isSelected =
      sel !== null &&
      sel.getFullYear() === date.getFullYear() &&
      sel.getMonth() === date.getMonth() &&
      sel.getDate() === date.getDate();

    const now = new Date();
    const isToday =
      now.getFullYear() === date.getFullYear() &&
      now.getMonth() === date.getMonth() &&
      now.getDate() === date.getDate();

    return cn(
      'flex size-8 items-center justify-center rounded-md text-xs transition-colors cursor-pointer',
      isSelected
        ? 'bg-primary text-primary-foreground font-medium'
        : isToday
          ? 'bg-accent text-accent-foreground font-medium'
          : 'hover:bg-muted text-foreground',
    );
  }

  writeValue(value: Date | null): void {
    this.value.set(value);
  }
  registerOnChange(fn: (val: Date | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
