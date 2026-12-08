import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-scroll-area',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"scroll-area"',
    '[class]': 'computedClass()',
  },
})
export class UiScrollArea {
  readonly orientation = input<'vertical' | 'horizontal' | 'both'>('vertical');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'relative block [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
      this.orientation() === 'vertical' && 'overflow-y-auto overflow-x-hidden',
      this.orientation() === 'horizontal' && 'overflow-x-auto overflow-y-hidden',
      this.orientation() === 'both' && 'overflow-auto',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-scroll-shadow',
  standalone: true,
  template: `
    <div class="h-full w-full overflow-y-auto [mask-image:linear-gradient(to_bottom,transparent,black_16px,black_calc(100%-16px),transparent)]">
      <ng-content />
    </div>
  `,
  host: {
    '[attr.data-slot]': '"scroll-shadow"',
    '[class]': 'computedClass()',
  },
})
export class UiScrollShadow {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('relative block overflow-hidden', this.class()));
}
