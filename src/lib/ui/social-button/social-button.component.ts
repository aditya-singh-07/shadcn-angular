import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'button[uiSocialButton], a[uiSocialButton]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"social-button"',
    '[class]': 'computedClass()',
  },
})
export class UiSocialButton {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      this.class(),
    ),
  );
}
