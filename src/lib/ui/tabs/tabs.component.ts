import { Component, computed, inject, input, model } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

export const tabsListVariants = cva(
  'group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-8 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none',
  {
    variants: {
      variant: {
        default: 'bg-muted',
        line: 'gap-1 bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

@Component({
  selector: 'ui-tabs',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"tabs"',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class UiTabs {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly value = model<string>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/tabs flex gap-2',
      this.orientation() === 'horizontal' ? 'flex-col' : 'flex-row',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-tabs-list',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'tablist',
    '[attr.data-slot]': '"tabs-list"',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class UiTabsList {
  readonly variant = input<VariantProps<typeof tabsListVariants>['variant']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(tabsListVariants({ variant: this.variant() }), this.class()),
  );
}

@Component({
  selector: 'ui-tabs-trigger, button[uiTabsTrigger]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'tab',
    '[attr.data-slot]': '"tabs-trigger"',
    '[attr.aria-selected]': 'isActive()',
    '[attr.data-active]': 'isActive() ? "" : null',
    '[class]': 'computedClass()',
    '(click)': 'activate()',
  },
})
export class UiTabsTrigger {
  private readonly tabs = inject(UiTabs);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly isActive = computed(() => this.tabs.value() === this.value());

  protected readonly computedClass = computed(() =>
    cn(
      'relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2.5 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground cursor-pointer',
      this.isActive() &&
        'bg-background text-foreground shadow-sm dark:border-input dark:bg-input/30 dark:text-foreground',
      this.class(),
    ),
  );

  activate() {
    if (!this.disabled()) {
      this.tabs.value.set(this.value());
    }
  }
}

@Component({
  selector: 'ui-tabs-content',
  standalone: true,
  template: `
    @if (isActive()) {
      <div role="tabpanel" class="flex-1 text-sm outline-none">
        <ng-content />
      </div>
    }
  `,
  host: {
    '[attr.data-slot]': '"tabs-content"',
    '[class]': 'computedClass()',
  },
})
export class UiTabsContent {
  private readonly tabs = inject(UiTabs);
  readonly value = input.required<string>();
  readonly class = input<string>('');

  protected readonly isActive = computed(() => this.tabs.value() === this.value());
  protected readonly computedClass = computed(() => cn('flex-1', this.class()));
}
