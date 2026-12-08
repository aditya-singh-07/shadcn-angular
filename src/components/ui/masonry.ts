import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-masonry, [uiMasonry]',
  standalone: true,
  host: {
    'data-slot': 'masonry',
    '[class]': 'computedClass()',
    '[style.column-count]': 'columns()',
    '[style.column-gap]': 'gap()',
  },
})
export class MasonryDirective {
  readonly columns = input<number>(3);
  readonly gap = input<string>('0.75rem');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('block w-full [&>*]:mb-3 [&>*]:break-inside-avoid', this.class())
  );
}
