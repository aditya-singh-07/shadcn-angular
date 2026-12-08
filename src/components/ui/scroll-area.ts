import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-scroll-area',
  standalone: true,
  template: `
    <div data-slot="scroll-area" [class]="computedClass()">
      <div
        data-slot="scroll-area-viewport"
        class="size-full overflow-auto rounded-[inherit] outline-none [scrollbar-width:thin]"
      >
        <ng-content />
      </div>
    </div>
  `,
  host: {
    class: 'block',
  },
})
export class ScrollAreaComponent {
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('relative overflow-hidden', this.class())
  );
}
