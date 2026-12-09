import { Component, computed, input, model } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const bannerVariants = cva(
  'group/banner flex w-full items-center justify-between gap-3 px-4 py-2.5 text-sm animate-in fade-in-0 slide-in-from-top-1 duration-200',
  {
    variants: {
      variant: {
        default: 'border-b bg-background text-foreground',
        muted: 'bg-muted text-foreground',
        inverted: 'bg-primary text-primary-foreground',
        outline: 'border bg-background text-foreground',
        info: 'bg-info/10 text-foreground',
        success: 'bg-success/10 text-foreground',
        warning: 'bg-warning/15 text-foreground',
        destructive: 'bg-destructive/10 text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type BannerVariants = VariantProps<typeof bannerVariants>;

@Component({
  selector: 'ui-banner',
  standalone: true,
  template: `
    @if (!dismissed()) {
      <div role="status" data-slot="banner" [attr.data-variant]="variant()" [class]="computedClass()">
        <div class="flex flex-1 items-center gap-2.5">
          <ng-content />
        </div>
        @if (dismissible()) {
          <button
            type="button"
            (click)="dismissed.set(true)"
            aria-label="Dismiss banner"
            class="inline-flex size-6 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        }
      </div>
    }
  `,
})
export class BannerComponent {
  readonly variant = input<BannerVariants['variant']>('default');
  readonly dismissible = input<boolean>(true);
  readonly dismissed = model<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(bannerVariants({ variant: this.variant() }), this.class())
  );
}

/* ---- Banner parts (mirror source) ---- */

@Component({
  selector: 'ui-banner-icon',
  standalone: true,
  template: `<span data-slot="banner-icon" aria-hidden="true" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class BannerIconComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-muted-foreground flex shrink-0 items-center [&_svg]:size-4 group-data-[variant=inverted]/banner:text-primary-foreground group-data-[variant=info]/banner:text-info group-data-[variant=success]/banner:text-success group-data-[variant=warning]/banner:text-warning group-data-[variant=destructive]/banner:text-destructive',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-banner-content',
  standalone: true,
  template: `<div data-slot="banner-content" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class BannerContentComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5', this.class()),
  );
}

@Component({
  selector: 'ui-banner-title',
  standalone: true,
  template: `<p data-slot="banner-title" [class]="computedClass()"><ng-content /></p>`,
  host: { class: 'contents' },
})
export class BannerTitleComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('font-medium', this.class()));
}

@Component({
  selector: 'ui-banner-description',
  standalone: true,
  template: `<p data-slot="banner-description" [class]="computedClass()"><ng-content /></p>`,
  host: { class: 'contents' },
})
export class BannerDescriptionComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-muted-foreground group-data-[variant=inverted]/banner:text-primary-foreground/70 group-data-[variant=destructive]/banner:text-destructive/80',
      this.class(),
    ),
  );
}
