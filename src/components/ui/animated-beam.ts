import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

let beamCounter = 0;

@Component({
  selector: 'ui-animated-beam',
  standalone: true,
  template: `
    <div data-slot="animated-beam" [class]="computedClass()">
      <svg
        fill="none"
        viewBox="0 0 400 96"
        class="pointer-events-none absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            [attr.id]="gradId"
            gradientUnits="userSpaceOnUse"
            [attr.x1]="reverse() ? 372 : 28"
            y1="48"
            [attr.x2]="reverse() ? 28 : 372"
            y2="48"
          >
            <stop offset="0" [attr.stop-color]="gradientStartColor()" />
            <stop offset="1" [attr.stop-color]="gradientStopColor()" />
          </linearGradient>
        </defs>
        <path
          [attr.d]="pathD()"
          [attr.stroke]="pathColor()"
          [attr.stroke-width]="pathWidth()"
          [attr.stroke-opacity]="pathOpacity()"
          stroke-linecap="round"
        />
        <path
          [attr.d]="pathD()"
          pathLength="100"
          [attr.stroke]="'url(#' + gradId + ')'"
          [attr.stroke-width]="pathWidth()"
          stroke-linecap="round"
          [attr.stroke-dasharray]="dashArray()"
          class="motion-reduce:hidden"
          [style.--beam-from]="beamFrom()"
          [style.--beam-to]="beamTo()"
          [style.stroke-dashoffset]="beamFrom()"
          style="animation-name: ui-beam; animation-timing-function: linear; animation-iteration-count: infinite;"
          [style.animation-duration.s]="duration()"
          [style.animation-delay.s]="delay()"
        />
      </svg>
      <div class="relative z-10 flex w-full items-center justify-between">
        <div class="flex size-14 items-center justify-center rounded-full border bg-background">
          <ng-content select="[slot=from]" />
        </div>
        <div class="flex size-14 items-center justify-center rounded-full border bg-background">
          <ng-content select="[slot=to]" />
        </div>
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class AnimatedBeamComponent {
  readonly gradId = `ui-beam-${++beamCounter}`;

  readonly curvature = input<number>(0);
  readonly reverse = input<boolean>(false);
  readonly duration = input<number>(2);
  readonly delay = input<number>(0);
  readonly beamLength = input<number>(20);
  readonly pathColor = input<string>('var(--muted-foreground)');
  readonly pathWidth = input<number>(2);
  readonly pathOpacity = input<number>(0.2);
  readonly gradientStartColor = input<string>('var(--color-violet-500, #8b5cf6)');
  readonly gradientStopColor = input<string>('var(--color-sky-400, #38bdf8)');
  readonly class = input<string>('');

  protected readonly dashArray = computed(() => {
    const len = this.beamLength();
    return `${len} ${100 - len + 100}`;
  });

  protected readonly beamFrom = computed(() => (this.reverse() ? -100 : this.beamLength()));
  protected readonly beamTo = computed(() => (this.reverse() ? this.beamLength() : -100));

  protected readonly pathD = computed(() => {
    const cy = 48 - this.curvature();
    return `M 28,48 Q 200,${cy} 372,48`;
  });

  protected readonly computedClass = computed(() =>
    cn('relative flex w-full max-w-md items-center justify-between p-6', this.class())
  );
}
