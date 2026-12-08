import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-empty',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty"',
    '[class]': 'computedClass()',
  },
})
export class UiEmpty {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-6 text-center text-balance md:p-12',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-empty-header',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty-header"',
    '[class]': 'computedClass()',
  },
})
export class UiEmptyHeader {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex max-w-sm flex-col items-center gap-2', this.class()),
  );
}

@Component({
  selector: 'ui-empty-media',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty-media"',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class UiEmptyMedia {
  readonly variant = input<'default' | 'icon'>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
      this.variant() === 'icon'
        ? "size-10 rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5"
        : 'bg-transparent',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-empty-title',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty-title"',
    '[class]': 'computedClass()',
  },
})
export class UiEmptyTitle {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm font-medium tracking-tight', this.class()),
  );
}

@Component({
  selector: 'ui-empty-description',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty-description"',
    '[class]': 'computedClass()',
  },
})
export class UiEmptyDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-empty-content',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"empty-content"',
    '[class]': 'computedClass()',
  },
})
export class UiEmptyContent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance', this.class()),
  );
}
