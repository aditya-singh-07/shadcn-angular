import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-scroll-shadow',
  standalone: true,
  template: `
    <div
      data-slot="scroll-shadow"
      [class]="computedClass()"
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block',
  },
})
export class ScrollShadowComponent {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'overflow-auto [scrollbar-width:thin]',
      this.orientation() === 'vertical'
        ? '[mask-image:linear-gradient(to_bottom,transparent,black_16px,black_calc(100%-16px),transparent)]'
        : '[mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]',
      this.class()
    )
  );
}
