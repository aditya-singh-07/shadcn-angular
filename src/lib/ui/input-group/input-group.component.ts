import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-input-group, [uiInputGroup]',
  standalone: true,
  template: `<ng-content />`,
  host: { role: 'group', 'data-slot': 'input-group', '[class]': 'computedClass()' },
})
export class UiInputGroup {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-input-group-addon, [uiInputGroupAddon]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'input-group-addon',
    '[attr.data-align]': 'align()',
    '[class]': 'computedClass()',
  },
})
export class UiInputGroupAddon {
  readonly align = input<'inline-start' | 'inline-end'>('inline-start');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex h-full items-center gap-1.5 px-2.5 text-sm font-medium text-muted-foreground select-none [&_svg:not([class*="size-"])]:size-4',
      this.align() === 'inline-start' ? 'order-first' : 'order-last',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'input[uiInputGroupInput]',
  standalone: true,
  host: {
    'data-slot': 'input-group-control',
    '[class]': 'computedClass()',
  },
})
export class UiInputGroupInput {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'h-full w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-2.5 py-1 text-sm shadow-none ring-0 outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50',
      this.class(),
    ),
  );
}
