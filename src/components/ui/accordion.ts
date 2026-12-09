import {
  Component,
  Directive,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-accordion, [uiAccordion]',
  standalone: true,
  host: {
    'data-slot': 'accordion',
    '[class]': 'computedClass()',
  },
})
export class AccordionDirective {
  readonly type = input<'single' | 'multiple'>('single');
  readonly collapsible = input<boolean>(true);
  readonly value = model<string | string[]>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col', this.class())
  );

  isOpen(itemValue: string): boolean {
    const val = this.value();
    if (Array.isArray(val)) {
      return val.includes(itemValue);
    }
    return val === itemValue;
  }

  toggle(itemValue: string): void {
    const current = this.value();
    if (this.type() === 'multiple') {
      const arr = Array.isArray(current) ? current : current ? [current] : [];
      if (arr.includes(itemValue)) {
        this.value.set(arr.filter((v) => v !== itemValue));
      } else {
        this.value.set([...arr, itemValue]);
      }
    } else {
      const str = Array.isArray(current) ? (current[0] ?? '') : current;
      if (str === itemValue) {
        if (this.collapsible()) {
          this.value.set('');
        }
      } else {
        this.value.set(itemValue);
      }
    }
  }
}

@Directive({
  selector: 'ui-accordion-item, [uiAccordionItem]',
  standalone: true,
  host: {
    'data-slot': 'accordion-item',
    '[attr.data-state]': 'isOpen() ? "open" : "closed"',
    '[class]': 'computedClass()',
  },
})
export class AccordionItemDirective {
  private readonly accordion = inject(AccordionDirective);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  readonly isOpen = computed(() => this.accordion.isOpen(this.value()));

  protected readonly computedClass = computed(() =>
    cn('block not-last:border-b', this.class())
  );

  toggle(): void {
    if (!this.disabled()) {
      this.accordion.toggle(this.value());
    }
  }
}

@Component({
  selector: 'button[uiAccordionTrigger], ui-accordion-trigger',
  standalone: true,
  template: `
    <span class="flex-1 text-left"><ng-content /></span>
    @if (item.isOpen()) {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-slot="accordion-trigger-icon"
        class="pointer-events-none ml-auto size-4 shrink-0 text-muted-foreground"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    } @else {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-slot="accordion-trigger-icon"
        class="pointer-events-none ml-auto size-4 shrink-0 text-muted-foreground"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    }
  `,
  host: {
    'data-slot': 'accordion-trigger',
    type: 'button',
    '[attr.aria-expanded]': 'item.isOpen()',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
    '[disabled]': 'item.disabled()',
    '[class]': 'computedClass()',
    '(click)': 'item.toggle()',
  },
})
export class AccordionTriggerComponent {
  protected readonly item = inject(AccordionItemDirective);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/accordion-trigger relative flex flex-1 w-full items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-accordion-content',
  standalone: true,
  template: `
    <div
      [class]="
        'grid transition-[grid-template-rows,opacity] duration-200 ease-out ' +
        (item.isOpen() ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')
      "
    >
      <div class="overflow-hidden">
        <div class="pt-0 pb-2.5 text-sm [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4">
          <ng-content />
        </div>
      </div>
    </div>
  `,
  host: {
    'data-slot': 'accordion-content',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
    '[class]': 'computedClass()',
  },
})
export class AccordionContentComponent {
  protected readonly item = inject(AccordionItemDirective);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('block overflow-hidden text-sm', this.class())
  );
}
