import { Component, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';

export const buttonGroupVariants = cva(
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          '[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
        vertical:
          'flex-col [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
);

export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>['orientation'];

@Component({
  selector: 'ui-button-group',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'group',
    '[attr.data-slot]': '"button-group"',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class UiButtonGroup {
  readonly orientation = input<ButtonGroupOrientation>('horizontal');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(buttonGroupVariants({ orientation: this.orientation() }), this.class()),
  );
}

@Component({
  selector: 'ui-button-group-text',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"button-group-text"',
    '[class]': 'computedClass()',
  },
})
export class UiButtonGroupText {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-button-group-separator',
  standalone: true,
  template: '',
  host: {
    role: 'separator',
    '[attr.data-slot]': '"button-group-separator"',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'computedClass()',
  },
})
export class UiButtonGroupSeparator {
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'relative self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:w-px data-[orientation=vertical]:h-auto',
      this.class(),
    ),
  );
}
