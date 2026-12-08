import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-breadcrumb',
  standalone: true,
  template: `<nav aria-label="breadcrumb"><ng-content /></nav>`,
  host: {
    '[attr.data-slot]': '"breadcrumb"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumb {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('block', this.class()));
}

@Component({
  selector: 'ui-breadcrumb-list',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"breadcrumb-list"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumbList {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-breadcrumb-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"breadcrumb-item"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumbItem {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('inline-flex items-center gap-1', this.class()),
  );
}

@Component({
  selector: 'a[uiBreadcrumbLink], ui-breadcrumb-link',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"breadcrumb-link"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumbLink {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('transition-colors hover:text-foreground cursor-pointer', this.class()),
  );
}

@Component({
  selector: 'ui-breadcrumb-page',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'link',
    'aria-disabled': 'true',
    'aria-current': 'page',
    '[attr.data-slot]': '"breadcrumb-page"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumbPage {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-normal text-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-breadcrumb-separator',
  standalone: true,
  template: `
    <span class="inline-flex items-center [&>svg]:size-3.5">
      <ng-content>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="m9 18 6-6-6-6"/></svg>
      </ng-content>
    </span>
  `,
  host: {
    role: 'presentation',
    'aria-hidden': 'true',
    '[attr.data-slot]': '"breadcrumb-separator"',
    '[class]': 'computedClass()',
  },
})
export class UiBreadcrumbSeparator {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('inline-flex items-center', this.class()));
}
