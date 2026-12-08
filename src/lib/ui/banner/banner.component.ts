import { Component, computed, input, model, output } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

export const bannerVariants = cva(
  'relative flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm transition-all',
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground border-border',
        info: 'border-info/30 bg-info/10 text-info',
        success: 'border-success/30 bg-success/10 text-success',
        warning: 'border-warning/30 bg-warning/10 text-warning',
        destructive: 'border-destructive/30 bg-destructive/10 text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type BannerVariant = VariantProps<typeof bannerVariants>['variant'];

@Component({
  selector: 'ui-banner',
  standalone: true,
  template: `
    @if (open()) {
      <div [attr.data-slot]="'banner'" [class]="computedClass()">
        <div class="flex flex-1 items-center gap-2.5">
          <ng-content />
        </div>
        <div class="flex items-center gap-2">
          <ng-content select="[bannerAction]" />
          @if (dismissible()) {
            <button
              type="button"
              aria-label="Dismiss banner"
              (click)="dismiss()"
              class="inline-flex size-6 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          }
        </div>
      </div>
    }
  `,
})
export class UiBanner {
  readonly variant = input<BannerVariant>('default');
  readonly dismissible = input<boolean>(true);
  readonly open = model<boolean>(true);
  readonly dismissed = output<void>();
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(bannerVariants({ variant: this.variant() }), this.class()),
  );

  dismiss() {
    this.open.set(false);
    this.dismissed.emit();
  }
}
