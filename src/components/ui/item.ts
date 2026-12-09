import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const itemVariants = cva(
  'group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted',
  {
    variants: {
      variant: {
        default: 'border-transparent',
        outline: 'border-border',
        muted: 'border-transparent bg-muted/50',
      },
      size: {
        default: 'gap-2.5 px-3 py-2.5',
        sm: 'gap-2.5 px-3 py-2.5',
        xs: 'gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export type ItemVariants = VariantProps<typeof itemVariants>;

@Directive({
  selector: 'ui-item, [uiItem]',
  standalone: true,
  host: {
    'data-slot': 'item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class ItemDirective {
  readonly variant = input<ItemVariants['variant']>('default');
  readonly size = input<ItemVariants['size']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(itemVariants({ variant: this.variant(), size: this.size() }), this.class())
  );
}

@Directive({
  selector: 'ui-item-group, [uiItemGroup]',
  standalone: true,
  host: {
    'data-slot': 'item-group',
    role: 'list',
    '[class]': 'computedClass()',
  },
})
export class ItemGroupDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2', this.class())
  );
}

@Directive({
  selector: 'ui-item-media, [uiItemMedia]',
  standalone: true,
  host: {
    'data-slot': 'item-media',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class ItemMediaDirective {
  readonly variant = input<'default' | 'icon' | 'image'>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none',
      this.variant() === 'default' && 'bg-transparent',
      this.variant() === 'icon' &&
        "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
      this.variant() === 'image' &&
        'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-item-content, [uiItemContent]',
  standalone: true,
  host: {
    'data-slot': 'item-content',
    '[class]': 'computedClass()',
  },
})
export class ItemContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none', this.class())
  );
}

@Directive({
  selector: 'ui-item-title, [uiItemTitle]',
  standalone: true,
  host: {
    'data-slot': 'item-title',
    '[class]': 'computedClass()',
  },
})
export class ItemTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-item-description, [uiItemDescription]',
  standalone: true,
  host: {
    'data-slot': 'item-description',
    '[class]': 'computedClass()',
  },
})
export class ItemDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-item-actions, [uiItemActions]',
  standalone: true,
  host: {
    'data-slot': 'item-actions',
    '[class]': 'computedClass()',
  },
})
export class ItemActionsDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex items-center gap-2', this.class())
  );
}

@Directive({
  selector: 'ui-item-separator, [uiItemSeparator]',
  standalone: true,
  host: { 'data-slot': 'item-separator', role: 'separator', '[class]': 'computedClass()' },
})
export class ItemSeparatorDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('my-2 block h-px bg-border', this.class()));
}

@Directive({
  selector: 'ui-item-header, [uiItemHeader]',
  standalone: true,
  host: { 'data-slot': 'item-header', '[class]': 'computedClass()' },
})
export class ItemHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex basis-full items-center justify-between gap-2', this.class()));
}

@Directive({
  selector: 'ui-item-footer, [uiItemFooter]',
  standalone: true,
  host: { 'data-slot': 'item-footer', '[class]': 'computedClass()' },
})
export class ItemFooterDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex basis-full items-center justify-between gap-2', this.class()));
}
