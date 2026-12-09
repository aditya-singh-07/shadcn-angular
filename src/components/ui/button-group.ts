import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          '*:data-slot:rounded-r-none [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0 [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg!',
        vertical:
          'flex-col *:data-slot:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0 [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg!',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>;

@Directive({
  selector: 'ui-button-group, [uiButtonGroup]',
  standalone: true,
  host: {
    role: 'group',
    'data-slot': 'button-group',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class ButtonGroupDirective {
  readonly orientation = input<ButtonGroupVariants['orientation']>('horizontal');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(buttonGroupVariants({ orientation: this.orientation() }), this.class())
  );
}

@Directive({
  selector: 'ui-button-group-text, [uiButtonGroupText]',
  standalone: true,
  host: {
    'data-slot': 'button-group-text',
    '[class]': 'computedClass()',
  },
})
export class ButtonGroupTextDirective {
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-button-group-separator, [uiButtonGroupSeparator]',
  standalone: true,
  host: {
    'data-slot': 'button-group-separator',
    role: 'separator',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class ButtonGroupSeparatorDirective {
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'relative shrink-0 self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:w-px data-[orientation=vertical]:h-auto',
      this.class()
    )
  );
}
