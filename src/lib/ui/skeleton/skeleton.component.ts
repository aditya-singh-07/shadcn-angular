import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-skeleton',
  standalone: true,
  template: '',
  host: {
    '[attr.data-slot]': '"skeleton"',
    '[class]': 'computedClass()',
  },
})
export class UiSkeleton {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('block animate-pulse rounded-md bg-muted', this.class()),
  );
}
