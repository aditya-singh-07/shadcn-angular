import { Directive, computed, inject, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-collapsible, [uiCollapsible]',
  standalone: true,
  exportAs: 'uiCollapsible',
  host: {
    'data-slot': 'collapsible',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[attr.data-disabled]': 'disabled() ? "" : null',
  },
})
export class CollapsibleDirective {
  readonly open = model<boolean>(false);
  readonly disabled = input<boolean>(false);

  toggle(): void {
    if (!this.disabled()) {
      this.open.update((v) => !v);
    }
  }
}

@Directive({
  selector: '[uiCollapsibleTrigger]',
  standalone: true,
  host: {
    'data-slot': 'collapsible-trigger',
    '[attr.aria-expanded]': 'collapsible.open()',
    '[attr.data-state]': 'collapsible.open() ? "open" : "closed"',
    '[attr.data-disabled]': 'collapsible.disabled() ? "" : null',
    '[attr.disabled]': 'collapsible.disabled() ? "" : null',
    '(click)': 'collapsible.toggle()',
  },
})
export class CollapsibleTriggerDirective {
  protected readonly collapsible = inject(CollapsibleDirective);
}

@Directive({
  selector: 'ui-collapsible-content, [uiCollapsibleContent]',
  standalone: true,
  host: {
    'data-slot': 'collapsible-content',
    '[attr.data-state]': 'collapsible.open() ? "open" : "closed"',
    '[hidden]': '!collapsible.open()',
    '[class]': 'computedClass()',
  },
})
export class CollapsibleContentDirective {
  protected readonly collapsible = inject(CollapsibleDirective);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'block overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 duration-150',
      this.class()
    )
  );
}
