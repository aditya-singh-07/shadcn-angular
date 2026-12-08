import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-menubar, [uiMenubar]',
  standalone: true,
  host: {
    role: 'menubar',
    'data-slot': 'menubar',
    '[class]': 'computedClass()',
  },
})
export class MenubarDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex h-8 w-fit items-center gap-0.5 rounded-lg border bg-background p-[3px]',
      this.class()
    )
  );
}

@Component({
  selector: 'button[uiMenubarTrigger], ui-menubar-trigger',
  standalone: true,
  template: `<ng-content />`,
  host: {
    type: 'button',
    role: 'menuitem',
    'data-slot': 'menubar-trigger',
    '[class]': 'computedClass()',
  },
})
export class MenubarTriggerComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none hover:bg-muted hover:text-foreground focus:bg-muted cursor-pointer',
      this.class()
    )
  );
}
