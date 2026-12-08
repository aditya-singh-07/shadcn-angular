import { Component, computed, input, model } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

export const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-muted aria-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer",
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border border-input bg-transparent hover:bg-muted',
      },
      size: {
        default: 'h-8 min-w-8 px-2',
        sm: 'h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-1.5 text-[0.8rem]',
        lg: 'h-9 min-w-9 px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ToggleVariant = VariantProps<typeof toggleVariants>['variant'];
export type ToggleSize = VariantProps<typeof toggleVariants>['size'];

@Component({
  selector: 'button[uiToggle], ui-toggle',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"toggle"',
    '[attr.aria-pressed]': 'pressed()',
    '[attr.data-pressed]': 'pressed() ? "" : null',
    '[class]': 'computedClass()',
    '(click)': 'toggle()',
  },
})
export class UiToggle {
  readonly variant = input<ToggleVariant>('default');
  readonly size = input<ToggleSize>('default');
  readonly pressed = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(toggleVariants({ variant: this.variant(), size: this.size() }), this.class()),
  );

  toggle() {
    if (!this.disabled()) {
      this.pressed.update((v) => !v);
    }
  }
}
