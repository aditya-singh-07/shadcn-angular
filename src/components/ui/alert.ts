import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        destructive:
          'bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type AlertVariants = VariantProps<typeof alertVariants>;

@Directive({
  selector: 'ui-alert, [uiAlert]',
  standalone: true,
  host: {
    'data-slot': 'alert',
    role: 'alert',
    '[class]': 'computedClass()',
  },
})
export class AlertDirective {
  readonly variant = input<AlertVariants['variant']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(alertVariants({ variant: this.variant() }), this.class())
  );
}

@Directive({
  selector: 'ui-alert-title, [uiAlertTitle]',
  standalone: true,
  host: {
    'data-slot': 'alert-title',
    '[class]': 'computedClass()',
  },
})
export class AlertTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-description, [uiAlertDescription]',
  standalone: true,
  host: {
    'data-slot': 'alert-description',
    '[class]': 'computedClass()',
  },
})
export class AlertDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-action, [uiAlertAction]',
  standalone: true,
  host: {
    'data-slot': 'alert-action',
    '[class]': 'computedClass()',
  },
})
export class AlertActionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('absolute top-2 right-2', this.class())
  );
}
