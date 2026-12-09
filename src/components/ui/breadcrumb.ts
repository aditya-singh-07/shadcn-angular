import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'nav[uiBreadcrumb], ui-breadcrumb',
  standalone: true,
  host: {
    'data-slot': 'breadcrumb',
    'aria-label': 'breadcrumb',
  },
})
export class BreadcrumbDirective {}

@Directive({
  selector: 'ol[uiBreadcrumbList], ui-breadcrumb-list',
  standalone: true,
  host: {
    'data-slot': 'breadcrumb-list',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbListDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground',
      this.class()
    )
  );
}

@Directive({
  selector: 'li[uiBreadcrumbItem], ui-breadcrumb-item',
  standalone: true,
  host: {
    'data-slot': 'breadcrumb-item',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbItemDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('inline-flex items-center gap-1', this.class())
  );
}

@Directive({
  selector: 'a[uiBreadcrumbLink], [uiBreadcrumbLink]',
  standalone: true,
  host: {
    'data-slot': 'breadcrumb-link',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbLinkDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('transition-colors hover:text-foreground', this.class())
  );
}

@Directive({
  selector: 'span[uiBreadcrumbPage], [uiBreadcrumbPage]',
  standalone: true,
  host: {
    'data-slot': 'breadcrumb-page',
    role: 'link',
    'aria-disabled': 'true',
    'aria-current': 'page',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbPageDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-normal text-foreground', this.class())
  );
}

@Component({
  selector: 'li[uiBreadcrumbSeparator], ui-breadcrumb-separator',
  standalone: true,
  template: `
    <ng-content>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-3.5"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </ng-content>
  `,
  host: {
    'data-slot': 'breadcrumb-separator',
    role: 'presentation',
    'aria-hidden': 'true',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbSeparatorComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('[&>svg]:size-3.5', this.class())
  );
}

@Component({
  selector: 'span[uiBreadcrumbEllipsis], ui-breadcrumb-ellipsis',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-4"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
    <span class="sr-only">More</span>
  `,
  host: {
    'data-slot': 'breadcrumb-ellipsis',
    role: 'presentation',
    'aria-hidden': 'true',
    '[class]': 'computedClass()',
  },
})
export class BreadcrumbEllipsisComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex size-5 items-center justify-center [&>svg]:size-4', this.class())
  );
}
