import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-message-scroller',
  standalone: true,
  template: `
    <div data-slot="message-scroller" [class]="computedClass()">
      <ng-content />
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MessageScrollerComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex max-h-60 flex-col gap-2 overflow-y-auto p-2 [scrollbar-width:thin]', this.class())
  );
}
