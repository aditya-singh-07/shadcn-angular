import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-time-picker',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TimePickerComponent),
      multi: true,
    },
  ],
  template: `
    <div data-slot="time-picker" [class]="computedClass()">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 shrink-0 text-muted-foreground" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      <div class="flex items-center gap-0.5 font-mono text-sm tabular-nums">
        <button
          type="button"
          role="spinbutton"
          [attr.aria-valuenow]="+displayHour()"
          [attr.aria-valuemin]="hourCycle() === 24 ? 0 : 1"
          [attr.aria-valuemax]="hourCycle() === 24 ? 23 : 12"
          [disabled]="isDisabled()"
          (keydown)="onSegmentKey($event, 'hour')"
          (click)="stepHour(1)"
          aria-label="Hours"
          class="rounded px-1 py-0.5 outline-none hover:bg-muted focus:bg-accent focus:text-accent-foreground cursor-pointer"
        >
          {{ displayHour() }}
        </button>
        <span class="text-muted-foreground">:</span>
        <button
          type="button"
          role="spinbutton"
          [attr.aria-valuenow]="+displayMinute()"
          aria-valuemin="0"
          aria-valuemax="59"
          [disabled]="isDisabled()"
          (keydown)="onSegmentKey($event, 'minute')"
          (click)="stepMinute(5)"
          aria-label="Minutes"
          class="rounded px-1 py-0.5 outline-none hover:bg-muted focus:bg-accent focus:text-accent-foreground cursor-pointer"
        >
          {{ displayMinute() }}
        </button>
        @if (hourCycle() === 12) {
          <button
            type="button"
            [disabled]="isDisabled()"
            (click)="togglePeriod()"
            aria-label="AM or PM"
            class="ml-1 rounded px-1.5 py-0.5 text-xs font-medium outline-none hover:bg-muted focus:bg-accent focus:text-accent-foreground cursor-pointer"
          >
            {{ period() }}
          </button>
        }
      </div>
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class TimePickerComponent implements ControlValueAccessor {
  readonly value = model<string>('09:30');
  readonly hourCycle = input<12 | 24>(12);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  private readonly parsed = computed(() => {
    const [hStr, mStr] = (this.value() || '09:30').split(':');
    const h = Math.min(23, Math.max(0, Number(hStr) || 0));
    const m = Math.min(59, Math.max(0, Number(mStr) || 0));
    return { h, m };
  });

  protected readonly period = computed(() => (this.parsed().h >= 12 ? 'PM' : 'AM'));

  protected readonly displayHour = computed(() => {
    const { h } = this.parsed();
    if (this.hourCycle() === 24) return String(h).padStart(2, '0');
    const h12 = h % 12 || 12;
    return String(h12).padStart(2, '0');
  });

  protected readonly displayMinute = computed(() =>
    String(this.parsed().m).padStart(2, '0')
  );

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-8 items-center gap-2 rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.isDisabled() && 'pointer-events-none opacity-50',
      this.class()
    )
  );

  stepHour(delta: number): void {
    if (this.isDisabled()) return;
    const { h, m } = this.parsed();
    const nextH = (h + delta + 24) % 24;
    this.commit(nextH, m);
  }

  stepMinute(delta: number): void {
    if (this.isDisabled()) return;
    const { h, m } = this.parsed();
    const nextM = (m + delta + 60) % 60;
    this.commit(h, nextM);
  }

  togglePeriod(): void {
    if (this.isDisabled()) return;
    const { h, m } = this.parsed();
    this.commit((h + 12) % 24, m);
  }

  onSegmentKey(ev: KeyboardEvent, seg: 'hour' | 'minute'): void {
    if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      if (seg === 'hour') this.stepHour(1);
      else this.stepMinute(1);
    } else if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      if (seg === 'hour') this.stepHour(-1);
      else this.stepMinute(-1);
    }
  }

  private commit(h: number, m: number): void {
    const formatted = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    this.value.set(formatted);
    this.onChange(formatted);
    this.onTouched();
  }

  writeValue(val: string): void {
    this.value.set(val || '09:30');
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
