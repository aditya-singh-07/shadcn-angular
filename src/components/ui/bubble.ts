import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-bubble',
  standalone: true,
  template: `
    <div [class]="wrapperClass()">
      <div data-slot="bubble-content" [class]="bubbleClass()">
        <ng-content />
      </div>
    </div>
  `,
  host: {
    'data-slot': 'bubble',
    class: 'block',
  },
})
export class BubbleComponent {
  readonly placement = input<'start' | 'end'>('start');
  readonly variant = input<
    'default' | 'secondary' | 'muted' | 'outline' | 'ghost' | 'destructive' | 'filled'
  >('default');
  readonly class = input<string>('');

  protected readonly wrapperClass = computed(() =>
    cn('flex w-full', this.placement() === 'end' ? 'justify-end' : 'justify-start')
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
                : 'border-none rounded-none bg-transparent p-0 text-foreground';

    return cn(
      'w-fit max-w-[80%] min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word',
      variantClasses,
      this.class()
    );
  });
}
