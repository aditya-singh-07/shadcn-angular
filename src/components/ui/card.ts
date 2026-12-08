import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-card, [uiCard]',
  standalone: true,
  host: {
    'data-slot': 'card',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class CardDirective {
  readonly size = input<'default' | 'sm'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-card-header, [uiCardHeader]',
  standalone: true,
  host: {
    'data-slot': 'card-header',
    '[class]': 'computedClass()',
  },
})
export class CardHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-card-title, [uiCardTitle]',
  standalone: true,
  host: {
    'data-slot': 'card-title',
    '[class]': 'computedClass()',
  },
})
export class CardTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-card-description, [uiCardDescription]',
  standalone: true,
  host: {
    'data-slot': 'card-description',
    '[class]': 'computedClass()',
  },
})
export class CardDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.class())
  );
}

@Directive({
  selector: 'ui-card-action, [uiCardAction]',
  standalone: true,
  host: {
    'data-slot': 'card-action',
    '[class]': 'computedClass()',
  },
})
export class CardActionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', this.class())
  );
}

@Directive({
  selector: 'ui-card-content, [uiCardContent]',
  standalone: true,
  host: {
    'data-slot': 'card-content',
    '[class]': 'computedClass()',
  },
})
export class CardContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('px-(--card-spacing)', this.class())
  );
}

@Directive({
  selector: 'ui-card-footer, [uiCardFooter]',
  standalone: true,
  host: {
    'data-slot': 'card-footer',
    '[class]': 'computedClass()',
  },
})
export class CardFooterDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)',
      this.class()
    )
  );
}
