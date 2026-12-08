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

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

interface CalendarDayCell {
  date: Date;
  outside: boolean;
}

@Component({
  selector: 'ui-calendar',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CalendarComponent),
      multi: true,
    },
  ],
  template: `
    <div
      data-slot="calendar"
      [class]="computedClass()"
      (mouseleave)="hoveredDate.set(null)"
    >
      <div class="relative flex flex-col gap-4 md:flex-row">
        @for (monthOffset of monthOffsets(); track monthOffset) {
          <div class="flex w-full flex-col gap-2">
            <div class="relative flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)">
              @if ($index === 0) {
                <button
                  type="button"
                  (click)="prevMonth()"
                  aria-label="Previous month"
                  class="absolute left-0 inline-flex size-(--cell-size) items-center justify-center rounded-lg border border-transparent text-foreground transition-colors select-none hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
                </button>
              }

              <div class="text-sm font-medium select-none">
                {{ getMonthLabel(monthOffset) }} {{ getMonthYear(monthOffset) }}
              </div>

              @if ($index === monthOffsets().length - 1) {
                <button
                  type="button"
                  (click)="nextMonth()"
                  aria-label="Next month"
                  class="absolute right-0 inline-flex size-(--cell-size) items-center justify-center rounded-lg border border-transparent text-foreground transition-colors select-none hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              }
            </div>

            <div class="w-full">
              <div class="grid grid-cols-7 text-center">
                @for (day of weekdays; track day) {
                  <div class="flex h-(--cell-size) items-center justify-center rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none">
                    {{ day }}
                  </div>
                }
              </div>

              <div class="mt-1 grid grid-cols-7 gap-y-1 text-center">
                @for (cell of getCells(monthOffset); track cell.date.getTime()) {
                  @if (showOutsideDays() || !cell.outside) {
                    <div [class]="dayWrapperClass(cell)">
                      <button
                        type="button"
                        (click)="selectDate(cell.date)"
                        (mouseenter)="onDayHover(cell.date)"
                        [attr.data-selected-single]="isSelectedSingle(cell.date) || null"
                        [attr.data-range-start]="isRangeStart(cell.date) || null"
                        [attr.data-range-middle]="isRangeMiddle(cell.date) || null"
                        [attr.data-range-end]="isRangeEnd(cell.date) || null"
                        [attr.data-today]="isToday(cell.date) || null"
                        [class]="dayButtonClass(cell)"
                      >
                        {{ cell.date.getDate() }}
                      </button>
                    </div>
                  } @else {
                    <div class="size-(--cell-size)"></div>
                  }
                }
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class CalendarComponent implements ControlValueAccessor {
  readonly mode = input<'single' | 'range'>('single');
  readonly value = model<Date | null>(null);
  readonly range = model<DateRange>({ from: null, to: null });
  readonly months = input<number>(1);
  readonly showOutsideDays = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly weekdays = WEEKDAYS;
  protected readonly viewDate = signal(new Date());
  protected readonly hoveredDate = signal<Date | null>(null);

  protected readonly monthOffsets = computed(() =>
    Array.from({ length: Math.max(1, this.months()) }, (_, i) => i)
  );

  protected readonly computedClass = computed(() =>
    cn(
      'group/calendar w-fit rounded-xl border bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent select-none',
      this.class()
    )
  );

  private onChange: (val: Date | DateRange | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected getMonthDate(offset: number): Date {
    const base = this.viewDate();
    return new Date(base.getFullYear(), base.getMonth() + offset, 1);
  }

  protected getMonthLabel(offset: number): string {
    return MONTHS[this.getMonthDate(offset).getMonth()];
  }

  protected getMonthYear(offset: number): number {
    return this.getMonthDate(offset).getFullYear();
  }

  protected getCells(offset: number): CalendarDayCell[] {
    const d = this.getMonthDate(offset);
    const y = d.getFullYear();
    const m = d.getMonth();
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const prevMonthDays = new Date(y, m, 0).getDate();

    const cells: CalendarDayCell[] = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ date: new Date(y, m - 1, prevMonthDays - i), outside: true });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({ date: new Date(y, m, day), outside: false });
    }
    const remainder = cells.length % 7;
    if (remainder > 0) {
      const trailing = 7 - remainder;
      for (let day = 1; day <= trailing; day++) {
        cells.push({ date: new Date(y, m + 1, day), outside: true });
      }
    }
    return cells;
  }

  prevMonth(): void {
    this.viewDate.update((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  nextMonth(): void {
    this.viewDate.update((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }

  onDayHover(date: Date): void {
    if (this.mode() === 'range') {
      const r = this.range();
      if (r.from && !r.to) {
        this.hoveredDate.set(date);
      }
    }
  }

  selectDate(date: Date): void {
    const clean = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    if (this.mode() === 'range') {
      const current = this.range();
      let next: DateRange;
      if (!current.from || (current.from && current.to)) {
        next = { from: clean, to: null };
      } else {
        const fromTime = this.dayTime(current.from);
        const clickTime = clean.getTime();
        if (clickTime < fromTime) {
          next = { from: clean, to: new Date(current.from.getFullYear(), current.from.getMonth(), current.from.getDate()) };
        } else {
          next = { from: current.from, to: clean };
        }
      }
      this.hoveredDate.set(null);
      this.range.set(next);
      this.onChange(next);
      this.onTouched();
    } else {
      this.value.set(clean);
      this.onChange(clean);
      this.onTouched();
    }
  }

  private dayTime(d: Date): number {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }

  private effectiveRange(): { start: number | null; end: number | null } {
    if (this.mode() !== 'range') return { start: null, end: null };
    const r = this.range();
    if (!r.from) return { start: null, end: null };
    const fromT = this.dayTime(r.from);
    if (r.to) {
      const toT = this.dayTime(r.to);
      return fromT <= toT ? { start: fromT, end: toT } : { start: toT, end: fromT };
    }
    const hover = this.hoveredDate();
    if (hover) {
      const hoverT = this.dayTime(hover);
      return fromT <= hoverT ? { start: fromT, end: hoverT } : { start: hoverT, end: fromT };
    }
    return { start: fromT, end: null };
  }

  protected isToday(date: Date): boolean {
    return this.dayTime(date) === this.dayTime(new Date());
  }

  protected isSelectedSingle(date: Date): boolean {
    if (this.mode() === 'range') return false;
    const v = this.value();
    return !!v && this.dayTime(v) === this.dayTime(date);
  }

  protected isRangeStart(date: Date): boolean {
    const { start, end } = this.effectiveRange();
    if (start === null) return false;
    const t = this.dayTime(date);
    return t === start && (end === null || start !== end);
  }

  protected isRangeEnd(date: Date): boolean {
    const { start, end } = this.effectiveRange();
    if (start === null || end === null) return false;
    const t = this.dayTime(date);
    return t === end;
  }

  protected isRangeMiddle(date: Date): boolean {
    const { start, end } = this.effectiveRange();
    if (start === null || end === null) return false;
    const t = this.dayTime(date);
    return t > start && t < end;
  }

  protected dayWrapperClass(cell: CalendarDayCell): string {
    const { start, end } = this.effectiveRange();
    const hasSpan = start !== null && end !== null && start !== end;
    const isStart = hasSpan && this.isRangeStart(cell.date);
    const isEnd = hasSpan && this.isRangeEnd(cell.date);
    const isMid = hasSpan && this.isRangeMiddle(cell.date);

    return cn(
      'relative flex items-center justify-center p-0 select-none',
      isStart && 'rounded-l-(--cell-radius) bg-muted',
      isMid && 'rounded-none bg-muted',
      isEnd && 'rounded-r-(--cell-radius) bg-muted'
    );
  }

  protected dayButtonClass(cell: CalendarDayCell): string {
    const single = this.isSelectedSingle(cell.date);
    const start = this.isRangeStart(cell.date);
    const end = this.isRangeEnd(cell.date);
    const middle = this.isRangeMiddle(cell.date);
    const today = this.isToday(cell.date);

    return cn(
      'relative z-10 inline-flex size-(--cell-size) items-center justify-center rounded-(--cell-radius) text-sm font-normal transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 cursor-pointer',
      single || start || end
        ? 'bg-primary text-primary-foreground font-medium'
        : middle
          ? 'rounded-none bg-transparent text-foreground hover:bg-muted'
          : today
            ? 'bg-muted text-foreground font-medium hover:bg-muted/80'
            : cell.outside
              ? 'text-muted-foreground opacity-50 hover:bg-muted'
              : 'text-foreground hover:bg-muted'
    );
  }

  writeValue(val: Date | DateRange | null): void {
    if (this.mode() === 'range') {
      const r = (val as DateRange | null) ?? { from: null, to: null };
      this.range.set({ from: r.from ?? null, to: r.to ?? null });
      if (r.from) {
        this.viewDate.set(new Date(r.from.getFullYear(), r.from.getMonth(), 1));
      }
    } else {
      const d = (val as Date | null) ?? null;
      this.value.set(d);
      if (d) {
        this.viewDate.set(new Date(d.getFullYear(), d.getMonth(), 1));
      }
    }
  }

  registerOnChange(fn: (val: Date | DateRange | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
