import { Component, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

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
  },
);

export type AlertVariant = VariantProps<typeof alertVariants>['variant'];

@Component({
  selector: 'ui-alert',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'alert',
    '[attr.data-slot]': '"alert"',
    '[class]': 'computedClass()',
  },
})
export class UiAlert {
  readonly variant = input<AlertVariant>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(alertVariants({ variant: this.variant() }), this.class()),
  );
}

@Component({
  selector: 'ui-alert-title',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"alert-title"',
    '[class]': 'computedClass()',
  },
})
export class UiAlertTitle {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-alert-description',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"alert-description"',
    '[class]': 'computedClass()',
  },
})
export class UiAlertDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-alert-action',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"alert-action"',
    '[class]': 'computedClass()',
  },
})
export class UiAlertAction {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('absolute top-2 right-2', this.class()),
  );
}
