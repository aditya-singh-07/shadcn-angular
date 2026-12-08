import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-separator, [uiSeparator]',
  standalone: true,
  host: {
    'data-slot': 'separator',
    role: 'separator',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class SeparatorDirective {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'block shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
      this.class()
    )
  );
}
