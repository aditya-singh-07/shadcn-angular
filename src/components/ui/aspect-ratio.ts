import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-aspect-ratio',
  standalone: true,
  template: `
    <div
      data-slot="aspect-ratio"
      [style.aspect-ratio]="ratio()"
      [class]="computedClass()"
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class AspectRatioComponent {
  readonly ratio = input<number | string>(16 / 9);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('relative w-full overflow-hidden', this.class())
  );
}
