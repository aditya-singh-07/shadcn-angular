import { Component, computed, inject, input, model } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-accordion',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"accordion"',
    '[class]': 'computedClass()',
  },
})
export class UiAccordion {
  readonly type = input<'single' | 'multiple'>('single');
  readonly collapsible = input<boolean>(true);
  readonly value = model<string | string[]>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() => cn('flex w-full flex-col', this.class()));

  isOpen(itemValue: string): boolean {
    const val = this.value();
    return Array.isArray(val) ? val.includes(itemValue) : val === itemValue;
  }

  toggleItem(itemValue: string) {
    if (this.type() === 'multiple') {
      const current = Array.isArray(this.value()) ? [...(this.value() as string[])] : [];
      const idx = current.indexOf(itemValue);
      if (idx >= 0) current.splice(idx, 1);
      else current.push(itemValue);
      this.value.set(current);
    } else {
      const current = this.value();
      if (current === itemValue) {
        if (this.collapsible()) this.value.set('');
      } else {
        this.value.set(itemValue);
      }
    }
  }
}

@Component({
  selector: 'ui-accordion-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"accordion-item"',
    '[attr.data-state]': 'isOpen() ? "open" : "closed"',
    '[class]': 'computedClass()',
  },
})
export class UiAccordionItem {
  private readonly accordion = inject(UiAccordion);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  readonly isOpen = computed(() => this.accordion.isOpen(this.value()));

  protected readonly computedClass = computed(() => cn('not-last:border-b', this.class()));

  toggle() {
    if (!this.disabled()) {
      this.accordion.toggleItem(this.value());
    }
  }
}

@Component({
  selector: 'ui-accordion-trigger',
  standalone: true,
  template: `
    <h3 class="flex">
      <button
        type="button"
        [attr.aria-expanded]="item.isOpen()"
        [disabled]="item.disabled()"
        (click)="item.toggle()"
        [class]="computedClass()"
      >
        <span class="flex-1 text-left"><ng-content /></span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-4 shrink-0 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="item.isOpen()"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </h3>
  `,
  host: {
    '[attr.data-slot]': '"accordion-trigger"',
  },
})
export class UiAccordionTrigger {
  protected readonly item = inject(UiAccordionItem);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-accordion-content',
  standalone: true,
  template: `
    @if (item.isOpen()) {
      <div [class]="computedClass()">
        <ng-content />
      </div>
    }
  `,
  host: {
    '[attr.data-slot]': '"accordion-content"',
  },
})
export class UiAccordionContent {
  protected readonly item = inject(UiAccordionItem);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('overflow-hidden pt-0 pb-2.5 text-sm text-muted-foreground animate-in fade-in-0', this.class()),
  );
}
