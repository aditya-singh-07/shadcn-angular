import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'select[uiNativeSelect]',
  standalone: true,
  host: {
    'data-slot': 'native-select',
    '[class]': 'computedClass()',
  },
})
export class NativeSelectDirective {
  readonly size = input<'default' | 'sm'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pr-8 pl-2.5 text-sm transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50',
      this.size() === 'sm' ? 'h-7 text-xs' : 'h-8',
      this.class()
    )
  );
}
