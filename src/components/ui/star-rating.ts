import {
  Component,
  computed,
  input,
  model,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-8',
};

@Component({
  selector: 'ui-star-rating',
  standalone: true,
  template: `
    <div
      data-slot="star-rating"
      [attr.role]="readOnly() || readonly() ? 'img' : 'radiogroup'"
      [attr.aria-label]="value() + ' out of ' + max() + ' stars'"
      [class]="computedClass()"
      (mouseleave)="hovered.set(null)"
    >
      @for (star of stars(); track star) {
        @if (readOnly() || readonly()) {
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            [class]="starIconClass(star)"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        } @else {
          <button
            type="button"
            role="radio"
            [attr.aria-checked]="value() === star"
            [attr.aria-label]="star + ' star' + (star > 1 ? 's' : '')"
            class="rounded-sm outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/30 cursor-pointer"
            (mouseenter)="hovered.set(star)"
            (click)="value.set(star)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              [class]="starIconClass(star)"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        }
      }
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class StarRatingComponent {
  readonly value = model<number>(0);
  readonly max = input<number>(5);
  readonly readOnly = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly class = input<string>('');

  protected readonly hovered = signal<number | null>(null);
  protected readonly active = computed(() => this.hovered() ?? this.value());
  protected readonly stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  protected readonly computedClass = computed(() =>
    cn('flex items-center gap-1', this.class())
  );

  protected starIconClass(star: number): string {
    const filled = star <= this.active();
    return cn(
      SIZE_CLASSES[this.size()],
      'transition-colors',
      filled ? 'fill-yellow-500 text-yellow-500' : 'fill-muted text-muted-foreground/40'
    );
  }
}
