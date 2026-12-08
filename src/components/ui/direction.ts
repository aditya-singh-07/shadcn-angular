import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

/**
 * Direction provider — sets `dir` on a wrapping element so descendants adopt
 * the writing direction (LTR/RTL). Mirrors the source `DirectionProvider`.
 */
@Component({
  selector: 'ui-direction',
  standalone: true,
  template: `<div [attr.dir]="direction()" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class DirectionComponent {
  readonly direction = input<'ltr' | 'rtl'>('ltr');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn(this.class()));
}
