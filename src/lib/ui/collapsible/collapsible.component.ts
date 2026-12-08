import { Component, computed, inject, input, model } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-collapsible',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"collapsible"',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[class]': 'computedClass()',
  },
})
export class UiCollapsible {
  readonly open = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('block', this.class()));

  toggle() {
    if (!this.disabled()) {
      this.open.set(!this.open());
    }
  }
}

@Component({
  selector: 'ui-collapsible-trigger, [uiCollapsibleTrigger]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"collapsible-trigger"',
    '[attr.aria-expanded]': 'collapsible.open()',
    '(click)': 'collapsible.toggle()',
    class: 'cursor-pointer',
  },
})
export class UiCollapsibleTrigger {
  protected readonly collapsible = inject(UiCollapsible);
}

@Component({
  selector: 'ui-collapsible-content',
  standalone: true,
  template: `
    @if (collapsible.open()) {
      <div class="animate-in fade-in-0">
        <ng-content />
      </div>
    }
  `,
  host: {
    '[attr.data-slot]': '"collapsible-content"',
  },
})
export class UiCollapsibleContent {
  protected readonly collapsible = inject(UiCollapsible);
}
