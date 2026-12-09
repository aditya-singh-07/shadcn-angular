import { Component, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const bubbleVariants = cva(
  'group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 self-start data-[align=end]:self-end group-data-[align=end]/message:self-end data-[variant=ghost]:max-w-full',
  {
    variants: {
      variant: {
        default:
          '*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80',
        secondary:
          '*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground',
        muted: '*:data-[slot=bubble-content]:bg-muted',
        tinted:
          '*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[slot=bubble-content]:text-foreground dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)]',
        outline:
          '*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background',
        ghost:
          'border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0',
        destructive:
          '*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive dark:*:data-[slot=bubble-content]:bg-destructive/20',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export type BubbleVariants = VariantProps<typeof bubbleVariants>;

/** Legacy single-component bubble (kept for showcase). */
@Component({
  selector: 'ui-bubble',
  standalone: true,
  template: `<div [class]="wrapperClass()"><div data-slot="bubble-content" [class]="bubbleClass()"><ng-content /></div></div>`,
  host: { 'data-slot': 'bubble', class: 'block' },
})
export class BubbleComponent {
  readonly placement = input<'start' | 'end'>('start');
  readonly variant = input<
    'default' | 'secondary' | 'muted' | 'outline' | 'ghost' | 'destructive' | 'filled' | 'tinted'
  >('default');
  readonly class = input<string>('');

  protected readonly wrapperClass = computed(() =>
    cn('flex w-full', this.placement() === 'end' ? 'justify-end' : 'justify-start'),
  );

  protected readonly bubbleClass = computed(() => {
    const v = this.variant();
    const resolved = v === 'filled' ? (this.placement() === 'end' ? 'default' : 'muted') : v;
    const variantClasses =
      resolved === 'default'
        ? 'bg-primary text-primary-foreground'
        : resolved === 'secondary'
          ? 'bg-secondary text-secondary-foreground'
          : resolved === 'muted'
            ? 'bg-muted text-foreground'
            : resolved === 'outline'
              ? 'border-border bg-background text-foreground'
              : resolved === 'destructive'
                ? 'bg-destructive/10 text-destructive dark:bg-destructive/20'
                : resolved === 'tinted'
                  ? 'bg-primary/10 text-foreground'
                  : 'border-none rounded-none bg-transparent p-0 text-foreground';
    return cn(
      'w-fit max-w-[80%] min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word',
      variantClasses,
      this.class(),
    );
  });
}

/** Composable parts. */
@Component({
  selector: 'ui-bubble-group',
  standalone: true,
  template: `<div data-slot="bubble-group" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class BubbleGroupComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex min-w-0 flex-col gap-2', this.class()));
}

@Component({
  selector: 'ui-bubble-row',
  standalone: true,
  template: `<div data-slot="bubble" [attr.data-variant]="variant()" [attr.data-align]="align()" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class BubbleRowComponent {
  readonly variant = input<BubbleVariants['variant']>('default');
  readonly align = input<'start' | 'end'>('start');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn(bubbleVariants({ variant: this.variant() }), this.class()));
}

@Component({
  selector: 'ui-bubble-content',
  standalone: true,
  template: `<div data-slot="bubble-content" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class BubbleContentComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-bubble-reactions',
  standalone: true,
  template: `<div data-slot="bubble-reactions" [attr.data-align]="align()" [attr.data-side]="side()" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class BubbleReactionsComponent {
  readonly align = input<'start' | 'end'>('end');
  readonly side = input<'top' | 'bottom'>('bottom');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm ring-3 ring-card has-[button]:p-0',
      this.side() === 'top' ? 'top-0 -translate-y-3/4' : 'bottom-0 translate-y-3/4',
      this.align() === 'start' ? 'left-3' : 'right-3',
      this.class(),
    ),
  );
}
