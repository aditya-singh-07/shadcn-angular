import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-bubble',
  standalone: true,
  template: `
    <div [class]="wrapperClass()">
      <div [class]="bubbleClass()">
        <ng-content />
      </div>
    </div>
  `,
})
export class UiBubble {
  readonly placement = input<'start' | 'end'>('start');
  readonly variant = input<'default' | 'filled' | 'outlined'>('default');
  readonly class = input<string>('');

  protected readonly wrapperClass = computed(() =>
    cn('flex w-full', this.placement() === 'end' ? 'justify-end' : 'justify-start'),
  );

  protected readonly bubbleClass = computed(() =>
    cn(
      'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm',
      this.placement() === 'end'
        ? 'bg-primary text-primary-foreground rounded-br-sm'
        : this.variant() === 'outlined'
          ? 'border border-border bg-background text-foreground rounded-bl-sm'
          : 'bg-muted text-foreground rounded-bl-sm',
      this.class(),
    ),
  );
}
