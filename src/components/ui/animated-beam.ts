import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-animated-beam',
  standalone: true,
  template: `
    <div data-slot="animated-beam" [class]="computedClass()">
      <svg
        fill="none"
        viewBox="0 0 320 80"
        class="h-20 w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d="M 24 40 Q 160 8 296 40"
          stroke="currentColor"
          stroke-opacity="0.18"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M 24 40 Q 160 8 296 40"
          stroke="url(#beam-grad)"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-dasharray="48 260"
          class="[animation:shimmer-slide_2.2s_linear_infinite]"
        />
        <defs>
          <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--primary)" stop-opacity="0" />
            <stop offset="50%" stop-color="var(--primary)" stop-opacity="1" />
            <stop offset="100%" stop-color="var(--info)" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div class="pointer-events-none absolute inset-0 flex items-center justify-between px-2">
        <div class="flex size-10 items-center justify-center rounded-full border bg-background shadow-xs text-xs font-medium">
          <ng-content select="[slot=from]" />
        </div>
        <div class="flex size-10 items-center justify-center rounded-full border bg-background shadow-xs text-xs font-medium">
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
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('relative flex h-20 w-full items-center justify-center', this.class())
  );
}
