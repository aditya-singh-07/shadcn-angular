import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-marquee',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      <div
        class="flex shrink-0 items-center gap-4 [animation:marquee_20s_linear_infinite] group-hover:[animation-play-state:paused]"
      >
        <ng-content />
      </div>
    </div>
  `,
})
export class UiMarquee {
  readonly pauseOnHover = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('group relative flex w-full overflow-hidden', this.class()),
  );
}
