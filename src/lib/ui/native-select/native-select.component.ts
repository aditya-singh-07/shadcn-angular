import { Directive, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Directive({
  selector: 'select[uiNativeSelect]',
  standalone: true,
  host: {
    'data-slot': 'native-select',
    '[class]': 'computedClass()',
  },
})
export class UiNativeSelect {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30',
      this.class()
    )
  );
}
