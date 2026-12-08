import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-divider',
  standalone: true,
  template: `
    @if (orientation() === 'horizontal') {
      <div class="h-px flex-1 bg-border"></div>
      <span class="shrink-0 text-xs text-muted-foreground empty:hidden">
        <ng-content />
      </span>
      <div class="h-px flex-1 bg-border"></div>
    } @else {
      <div class="w-px flex-1 bg-border"></div>
    }
  `,
  host: {
    role: 'separator',
    '[attr.data-slot]': '"divider"',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class UiDivider {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex items-center gap-3',
      this.orientation() === 'horizontal' ? 'w-full flex-row' : 'h-full flex-col self-stretch',
      this.class(),
    ),
  );
}
