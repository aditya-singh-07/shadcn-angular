import { Component, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const markerVariants = cva(
  'group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-muted-foreground [&_svg:not([class*=size-])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground',
  {
    variants: {
      variant: {
        default: '',
        separator:
          'before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border',
        border: 'border-b border-border pb-2',
      },
    },
  },
);

export type MarkerVariants = VariantProps<typeof markerVariants>;

@Component({
  selector: 'ui-marker',
  standalone: true,
  template: `<div
    data-slot="marker"
    [attr.data-variant]="variant()"
    [class]="computedClass()"
  ><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MarkerComponent {
  readonly variant = input<MarkerVariants['variant']>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn(markerVariants({ variant: this.variant() }), this.class()));
}

@Component({
  selector: 'ui-marker-icon',
  standalone: true,
  template: `<span data-slot="marker-icon" aria-hidden="true" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class MarkerIconComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}

@Component({
  selector: 'ui-marker-content',
  standalone: true,
  template: `<span data-slot="marker-content" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class MarkerContentComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      this.class(),
    ),
  );
}
