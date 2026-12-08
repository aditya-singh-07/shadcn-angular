import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-marquee',
  standalone: true,
  template: `
    <div
      data-slot="marquee"
      [class]="computedClass()"
    >
      <div
        [class]="trackClass()"
        [style.animation-duration.s]="duration()"
        [style.animation-direction]="reverse() ? 'reverse' : 'normal'"
      >
        <ng-content />
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MarqueeComponent {
  readonly pauseOnHover = input<boolean>(true);
  readonly reverse = input<boolean>(false);
  readonly duration = input<number>(20);
  readonly fadeEdges = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group relative flex w-full overflow-hidden select-none',
      this.fadeEdges() && '[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
      this.class()
    )
  );

  protected readonly trackClass = computed(() =>
    cn(
      'flex shrink-0 items-center gap-4 [animation:marquee_20s_linear_infinite]',
      this.pauseOnHover() && 'group-hover:[animation-play-state:paused]'
    )
  );
}
