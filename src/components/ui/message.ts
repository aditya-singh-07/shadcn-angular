import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-message',
  standalone: true,
  template: `
    <div
      data-slot="message"
      [attr.data-from]="from()"
      [class]="computedClass()"
    >
      <div class="max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed"
        [class.bg-primary]="from() === 'user'"
        [class.text-primary-foreground]="from() === 'user'"
        [class.ml-auto]="from() === 'user'"
        [class.bg-muted]="from() === 'assistant'"
        [class.text-foreground]="from() === 'assistant'"
      >
        <ng-content />
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MessageComponent {
  readonly from = input<'user' | 'assistant'>('assistant');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-1', this.class())
  );
}
