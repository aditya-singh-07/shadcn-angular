import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-kbd, kbd[uiKbd]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"kbd"',
    '[class]': 'computedClass()',
  },
})
export class UiKbd {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-kbd-group',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"kbd-group"',
    '[class]': 'computedClass()',
  },
})
export class UiKbdGroup {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('inline-flex items-center gap-1', this.class()),
  );
}
