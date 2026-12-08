import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-shimmer',
  standalone: true,
  template: `
    <span [class]="computedClass()">
      <ng-content />
    </span>
  `,
})
export class ShimmerComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'inline-block bg-gradient-to-r from-muted-foreground/50 via-foreground to-muted-foreground/50 bg-[length:200%_100%] bg-clip-text text-transparent animate-pulse',
      this.class()
    )
  );
}
