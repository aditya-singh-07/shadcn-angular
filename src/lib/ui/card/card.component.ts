import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-card, div[uiCard]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card"',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class UiCard {
  readonly size = input<'default' | 'sm'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-card-header',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-header"',
    '[class]': 'computedClass()',
  },
})
export class UiCardHeader {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-card-title',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-title"',
    '[class]': 'computedClass()',
  },
})
export class UiCardTitle {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm', this.class()),
  );
}

@Component({
  selector: 'ui-card-description',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-description"',
    '[class]': 'computedClass()',
  },
})
export class UiCardDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-card-action',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-action"',
    '[class]': 'computedClass()',
  },
})
export class UiCardAction {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', this.class()),
  );
}

@Component({
  selector: 'ui-card-content',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-content"',
    '[class]': 'computedClass()',
  },
})
export class UiCardContent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('px-(--card-spacing)', this.class()),
  );
}

@Component({
  selector: 'ui-card-footer',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"card-footer"',
    '[class]': 'computedClass()',
  },
})
export class UiCardFooter {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)', this.class()),
  );
}
