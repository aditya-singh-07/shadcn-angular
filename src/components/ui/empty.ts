import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-empty, [uiEmpty]',
  standalone: true,
  host: {
    'data-slot': 'empty',
    '[class]': 'computedClass()',
  },
})
export class EmptyDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-empty-header, [uiEmptyHeader]',
  standalone: true,
  host: {
    'data-slot': 'empty-header',
    '[class]': 'computedClass()',
  },
})
export class EmptyHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex max-w-sm flex-col items-center gap-2', this.class())
  );
}

export const emptyMediaVariants = cva(
  'mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type EmptyMediaVariants = VariantProps<typeof emptyMediaVariants>;

@Directive({
  selector: 'ui-empty-media, [uiEmptyMedia]',
  standalone: true,
  host: {
    'data-slot': 'empty-icon',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class EmptyMediaDirective {
  readonly variant = input<EmptyMediaVariants['variant']>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(emptyMediaVariants({ variant: this.variant() }), this.class())
  );
}

@Directive({
  selector: 'ui-empty-title, [uiEmptyTitle]',
  standalone: true,
  host: {
    'data-slot': 'empty-title',
    '[class]': 'computedClass()',
  },
})
export class EmptyTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-heading text-sm font-medium tracking-tight', this.class())
  );
}

@Directive({
  selector: 'ui-empty-description, [uiEmptyDescription]',
  standalone: true,
  host: {
    'data-slot': 'empty-description',
    '[class]': 'computedClass()',
  },
})
export class EmptyDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-empty-content, [uiEmptyContent]',
  standalone: true,
  host: {
    'data-slot': 'empty-content',
    '[class]': 'computedClass()',
  },
})
export class EmptyContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance',
      this.class()
    )
  );
}
