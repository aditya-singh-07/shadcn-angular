import { Component, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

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
  },
);

@Component({
  selector: 'ui-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item"',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class UiItem {
  readonly variant = input<VariantProps<typeof itemVariants>['variant']>('default');
  readonly size = input<VariantProps<typeof itemVariants>['size']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(itemVariants({ variant: this.variant(), size: this.size() }), this.class()),
  );
}

@Component({
  selector: 'ui-item-media',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item-media"',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class UiItemMedia {
  readonly variant = input<'default' | 'icon' | 'image'>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex shrink-0 items-center justify-center gap-2 self-start [&_svg]:pointer-events-none',
      this.variant() === 'icon' && "size-8 rounded-lg border bg-muted [&_svg:not([class*='size-'])]:size-4",
      this.variant() === 'image' && 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-item-content',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item-content"',
    '[class]': 'computedClass()',
  },
})
export class UiItemContent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none', this.class()),
  );
}

@Component({
  selector: 'ui-item-title',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item-title"',
    '[class]': 'computedClass()',
  },
})
export class UiItemTitle {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('line-clamp-1 flex w-fit items-center gap-2 font-heading text-sm leading-snug font-medium underline-offset-4', this.class()),
  );
}

@Component({
  selector: 'ui-item-description',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item-description"',
    '[class]': 'computedClass()',
  },
})
export class UiItemDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-item-actions',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"item-actions"',
    '[class]': 'computedClass()',
  },
})
export class UiItemActions {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex items-center gap-2', this.class()),
  );
}

@Component({
  selector: 'ui-item-group',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'list',
    '[attr.data-slot]': '"item-group"',
    '[class]': 'computedClass()',
  },
})
export class UiItemGroup {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/item-group flex w-full flex-col gap-2', this.class()),
  );
}
