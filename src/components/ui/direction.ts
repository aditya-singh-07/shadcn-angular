import { Directive, input } from '@angular/core';

@Directive({
  selector: 'ui-direction, [uiDirection]',
  standalone: true,
  host: {
    'data-slot': 'direction',
    '[attr.dir]': 'dir()',
  },
})
export class DirectionDirective {
  readonly dir = input<'ltr' | 'rtl'>('ltr');
}
