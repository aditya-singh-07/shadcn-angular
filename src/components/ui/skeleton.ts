import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-skeleton, [uiSkeleton]',
  standalone: true,
  host: {
    'data-slot': 'skeleton',
    '[class]': 'computedClass()',
  },
})
export class SkeletonDirective {
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('block animate-pulse rounded-md bg-muted', this.class())
  );
}
