import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-spinner',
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
      class="size-full"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  `,
  host: {
    role: 'status',
    '[attr.aria-label]': 'label()',
    '[attr.data-slot]': '"spinner"',
    '[class]': 'computedClass()',
  },
})
export class UiSpinner {
  readonly label = input<string>('Loading');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('inline-block size-4 animate-spin text-current', this.class()),
  );
}
