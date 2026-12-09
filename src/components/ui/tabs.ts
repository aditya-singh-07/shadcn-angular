import {
  Component,
  Directive,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-tabs, [uiTabs]',
  standalone: true,
  host: {
    'data-slot': 'tabs',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class TabsDirective {
  readonly value = model<string>('');
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/tabs flex gap-2',
      this.orientation() === 'horizontal' ? 'flex-col' : 'flex-row',
      this.class()
    )
  );
}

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
  }
);

export type TabsListVariants = VariantProps<typeof tabsListVariants>;

@Directive({
  selector: 'ui-tabs-list, [uiTabsList]',
  standalone: true,
  host: {
    'data-slot': 'tabs-list',
    role: 'tablist',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class TabsListDirective {
  readonly variant = input<TabsListVariants['variant']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(tabsListVariants({ variant: this.variant() }), this.class())
  );
}

@Component({
  selector: 'button[uiTabsTrigger], ui-tabs-trigger',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'tabs-trigger',
    role: 'tab',
    type: 'button',
    '[attr.aria-selected]': 'isActive()',
    '[attr.data-active]': 'isActive() ? "" : null',
    '[disabled]': 'disabled()',
    '[class]': 'computedClass()',
    '(click)': 'select()',
  },
})
export class TabsTriggerComponent {
  private readonly tabs = inject(TabsDirective);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly isActive = computed(() => this.tabs.value() === this.value());

  protected readonly computedClass = computed(() =>
    cn(
      "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-[active]:shadow-sm group-data-[variant=line]/tabs-list:data-[active]:shadow-none group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[active]:bg-transparent data-[active]:bg-background data-[active]:text-foreground dark:data-[active]:border-input dark:data-[active]:bg-input/30 dark:data-[active]:text-foreground cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      'after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100',
      this.class()
    )
  );

  select(): void {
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
      <div class="animate-in fade-in-0 duration-150">
        <ng-content />
      </div>
    }
  `,
  host: {
    'data-slot': 'tabs-content',
    role: 'tabpanel',
    '[class]': 'computedClass()',
  },
})
export class TabsContentComponent {
  private readonly tabs = inject(TabsDirective);
  readonly value = input.required<string>();
  readonly class = input<string>('');

  protected readonly isActive = computed(() => this.tabs.value() === this.value());

  protected readonly computedClass = computed(() =>
    this.isActive() ? cn('block flex-1 text-sm outline-none', this.class()) : 'hidden'
  );
}
