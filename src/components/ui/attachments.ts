import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-attachments, [uiAttachments]',
  standalone: true,
  host: {
    'data-slot': 'attachments',
    '[class]': 'computedClass()',
  },
})
export class AttachmentsDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-wrap items-center gap-2', this.class())
  );
}
