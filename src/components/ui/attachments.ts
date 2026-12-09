import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-attachments, [uiAttachments]',
  standalone: true,
  host: {
    'data-slot': 'attachments',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class AttachmentsDirective {
  readonly variant = input<'grid' | 'inline' | 'list'>('inline');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() => {
    const v = this.variant();
    const layout =
      v === 'list'
        ? 'flex w-full flex-col gap-2'
        : 'flex flex-wrap items-center gap-2';
    return cn(layout, this.class());
  });
}
