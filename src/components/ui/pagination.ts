import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';
import { buttonVariants } from './button';

@Directive({
  selector: 'nav[uiPagination], ui-pagination',
  standalone: true,
  host: {
    role: 'navigation',
    'aria-label': 'pagination',
    'data-slot': 'pagination',
    '[class]': 'computedClass()',
  },
})
export class PaginationDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('mx-auto flex w-full justify-center', this.class())
  );
}

@Directive({
  selector: 'ul[uiPaginationContent], ui-pagination-content',
  standalone: true,
  host: {
    'data-slot': 'pagination-content',
    '[class]': 'computedClass()',
  },
})
export class PaginationContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex items-center gap-0.5', this.class())
  );
}

@Directive({
  selector: 'li[uiPaginationItem], ui-pagination-item',
  standalone: true,
  host: {
    'data-slot': 'pagination-item',
  },
})
export class PaginationItemDirective {}

@Directive({
  selector: 'a[uiPaginationLink], button[uiPaginationLink]',
  standalone: true,
  host: {
    'data-slot': 'pagination-link',
    '[attr.aria-current]': 'isActive() ? "page" : null',
    '[attr.data-active]': 'isActive() || null',
    '[class]': 'computedClass()',
  },
})
export class PaginationLinkDirective {
  readonly isActive = input<boolean>(false);
  readonly size = input<'default' | 'sm' | 'lg' | 'icon'>('icon');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      buttonVariants({
        variant: this.isActive() ? 'outline' : 'ghost',
        size: this.size(),
      }),
      this.class()
    )
  );
}

@Component({
  selector: 'a[uiPaginationPrevious], button[uiPaginationPrevious]',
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
      data-icon="inline-start"
      class="size-4"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
    <span class="hidden sm:block">Previous</span>
  `,
  host: {
    'data-slot': 'pagination-previous',
    'aria-label': 'Go to previous page',
    '[class]': 'computedClass()',
  },
})
export class PaginationPreviousComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'default' }), 'pl-1.5!', this.class())
  );
}

@Component({
  selector: 'a[uiPaginationNext], button[uiPaginationNext]',
  standalone: true,
  template: `
    <span class="hidden sm:block">Next</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      data-icon="inline-end"
      class="size-4"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  `,
  host: {
    'data-slot': 'pagination-next',
    'aria-label': 'Go to next page',
    '[class]': 'computedClass()',
  },
})
export class PaginationNextComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'default' }), 'pr-1.5!', this.class())
  );
}

@Component({
  selector: 'span[uiPaginationEllipsis], ui-pagination-ellipsis',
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
    <span class="sr-only">More pages</span>
  `,
  host: {
    'data-slot': 'pagination-ellipsis',
    'aria-hidden': 'true',
    '[class]': 'computedClass()',
  },
})
export class PaginationEllipsisComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4", this.class())
  );
}
