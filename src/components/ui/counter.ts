import {
  Component,
  OnDestroy,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

@Component({
  selector: 'ui-counter',
  standalone: true,
  template: `
    <span
      data-slot="counter"
      [attr.aria-label]="ariaLabel()"
      [class]="computedClass()"
    >
      {{ prefix() }}{{ formatted() }}{{ suffix() }}
    </span>
  `,
})
export class CounterComponent implements OnDestroy {
  readonly value = input<number>(0);
  readonly from = input<number>(0);
  readonly duration = input<number>(1200);
  readonly delay = input<number>(0);
  readonly locale = input<string>('en-US');
  readonly format = input<Intl.NumberFormatOptions | undefined>(undefined);
  readonly prefix = input<string>('');
  readonly suffix = input<string>('');
  readonly class = input<string>('');
  readonly onComplete = output<number>();

  private readonly current = signal<number>(0);
  private rafId: number | null = null;
  private delayTimer: ReturnType<typeof setTimeout> | null = null;
  private initialized = false;
  private lastTarget = 0;

  protected readonly formatted = computed(() =>
    new Intl.NumberFormat(this.locale(), this.format()).format(this.current())
  );

  protected readonly ariaLabel = computed(
    () => `${this.prefix()}${new Intl.NumberFormat(this.locale(), this.format()).format(this.value())}${this.suffix()}`
  );

  protected readonly computedClass = computed(() =>
    cn(
      'font-heading inline-flex items-baseline font-semibold tracking-tight tabular-nums',
      this.class()
    )
  );

  constructor() {
    effect(
      () => {
        const target = this.value();
        const start = this.initialized ? this.lastTarget : this.from();
        this.initialized = true;
        this.lastTarget = target;
        this.animate(start, target);
      },
      { allowSignalWrites: true }
    );
  }

  replay(): void {
    this.animate(this.from(), this.value());
  }

  private animate(startVal: number, endVal: number): void {
    this.cancel();
    const dur = Math.max(0, this.duration());
    if (dur === 0 || startVal === endVal || typeof requestAnimationFrame === 'undefined') {
      this.current.set(endVal);
      return;
    }

    const decimals = Math.max(
      this.countDecimals(startVal),
      this.countDecimals(endVal)
    );
    const factor = Math.pow(10, decimals);

    this.current.set(startVal);
    const run = () => {
      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / dur);
        const eased = easeOutQuart(progress);
        const raw = startVal + (endVal - startVal) * eased;
        this.current.set(decimals > 0 ? Math.round(raw * factor) / factor : Math.round(raw));
        if (progress < 1) {
          this.rafId = requestAnimationFrame(step);
        } else {
          this.current.set(endVal);
          this.rafId = null;
          this.onComplete.emit(endVal);
        }
      };
      this.rafId = requestAnimationFrame(step);
    };

    const d = this.delay();
    if (d > 0) {
      this.delayTimer = setTimeout(run, d);
    } else {
      run();
    }
  }

  private countDecimals(n: number): number {
    const str = String(n);
    const idx = str.indexOf('.');
    return idx >= 0 ? str.length - idx - 1 : 0;
  }

  private cancel(): void {
    if (this.delayTimer !== null) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }
    if (this.rafId !== null && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  ngOnDestroy(): void {
    this.cancel();
  }
}
