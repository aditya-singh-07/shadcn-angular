import { Component, computed, input, model, signal } from '@angular/core';
import { cn } from '@/lib/utils';

const STAR_PATH =
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z';

const SIZE_CLASSES: Record<string, string> = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-8',
};

/** Simple fixed-value star rating (mirrors the source `star-rating` component). */
@Component({
  selector: 'ui-star-rating',
  standalone: true,
  template: `
    <div
      [attr.role]="readOnly() ? 'img' : 'radiogroup'"
      [attr.aria-label]="value() + ' out of ' + max() + ' stars'"
      [class]="computedClass()"
      (mouseleave)="hovered.set(null)"
    >
      @for (starValue of starValues(); track starValue) {
        @if (readOnly()) {
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            [class]="starClass(starValue)"
          >
            <path [attr.d]="starPath" />
          </svg>
        } @else {
          <button
            type="button"
            role="radio"
            [attr.aria-checked]="value() === starValue"
            [attr.aria-label]="starValue + (starValue > 1 ? ' stars' : ' star')"
            class="rounded-sm outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/30 cursor-pointer"
            (mouseenter)="hovered.set(starValue)"
            (click)="onSelect(starValue)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
              [class]="starClass(starValue)"
            >
              <path [attr.d]="starPath" />
            </svg>
          </button>
        }
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class StarRatingComponent {
  readonly value = model<number>(0);
  readonly max = input<number>(5);
  readonly readOnly = input<boolean>(false);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly class = input<string>('');

  protected readonly hovered = signal<number | null>(null);
  protected readonly starPath = STAR_PATH;

  protected readonly computedClass = computed(() => cn('flex items-center gap-1', this.class()));

  protected readonly starValues = computed(() =>
    Array.from({ length: this.max() }, (_, i) => i + 1),
  );

  protected starClass(starValue: number): string {
    const active = this.hovered() ?? this.value();
    const filled = starValue <= active;
    return cn(
      SIZE_CLASSES[this.size()] ?? SIZE_CLASSES['md'],
      filled ? 'fill-yellow-500 text-yellow-500' : 'fill-muted text-muted-foreground/40',
    );
  }

  protected onSelect(v: number): void {
    if (!this.readOnly()) this.value.set(v);
  }
}
