import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-aspect-ratio',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"aspect-ratio"',
    '[style.aspect-ratio]': 'ratio()',
    '[class]': 'computedClass()',
  },
})
export class UiAspectRatio {
  readonly ratio = input<number | string>(16 / 9);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('relative block w-full overflow-hidden', this.class()),
  );
}
