import { Component, ViewEncapsulation, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

/**
 * Animated text shimmer. The moving highlight sweeps across the text via a
 * CSS keyframe (no JS); reduced-motion users get a static gradient.
 */
@Component({
  selector: 'ui-shimmer',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <span
      [class]="computedClass()"
      [style.--spread]="spreadPx()"
      [style.--shimmer-duration]="duration() + 's'"
      [style.background-position]="'100% center'"
    >
      <ng-content />
    </span>
  `,
  styles: [
    `
      @keyframes ui-shimmer {
        from {
          background-position: 100% center;
        }
        to {
          background-position: 0% center;
        }
      }
      .ui-shimmer-animate {
        animation: ui-shimmer var(--shimmer-duration, 2s) linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .ui-shimmer-animate {
          animation: none;
        }
      }
    `,
  ],
})
export class ShimmerComponent {
  readonly class = input<string>('');
  readonly spread = input<number>(2);
  readonly duration = input<number>(2);

  protected readonly spreadPx = computed(() => `${this.spread() * 20}px`);

  protected readonly computedClass = computed(() =>
    cn(
      'ui-shimmer-animate relative inline-block bg-clip-text text-transparent',
      '[--bg:linear-gradient(90deg,#0000_calc(50%-var(--spread)),var(--color-background),#0000_calc(50%+var(--spread)))]',
      '[background-repeat:no-repeat,padding-box] [background-size:250%_100%,auto] [background-image:var(--bg),linear-gradient(var(--color-muted-foreground),var(--color-muted-foreground))]',
      this.class(),
    ),
  );
}
