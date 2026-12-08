import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-indicator',
  standalone: true,
  template: `
    <span class="relative inline-flex">
      <ng-content />
      <span [class]="dotClass()"></span>
    </span>
  `,
})
export class UiIndicator {
  readonly variant = input<'default' | 'success' | 'warning' | 'destructive' | 'info'>('success');
  readonly pulse = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly dotClass = computed(() =>
    cn(
      'absolute -top-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-background',
      this.variant() === 'default' && 'bg-primary',
      this.variant() === 'success' && 'bg-success',
      this.variant() === 'warning' && 'bg-warning',
      this.variant() === 'destructive' && 'bg-destructive',
      this.variant() === 'info' && 'bg-info',
      this.pulse() && 'animate-pulse',
      this.class(),
    ),
  );
}
