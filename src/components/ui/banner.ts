import { Component, computed, input, model } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const bannerVariants = cva(
  'group/banner flex w-full items-center justify-between gap-3 px-4 py-2.5 text-sm',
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
      <div role="status" data-slot="banner" [class]="computedClass()">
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
