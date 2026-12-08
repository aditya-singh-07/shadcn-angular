import { Component, computed, input, model } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-carousel',
  standalone: true,
  template: `
    <div class="relative w-full overflow-hidden rounded-xl border bg-card">
      <div
        class="flex transition-transform duration-300 ease-out"
        [style.transform]="'translateX(-' + activeIndex() * 100 + '%)'"
      >
        <ng-content />
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        [disabled]="activeIndex() <= 0"
        (click)="prev()"
        class="absolute top-1/2 left-2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full border bg-background/80 backdrop-blur-xs shadow-sm hover:bg-background disabled:opacity-40 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        [disabled]="activeIndex() >= totalSlides() - 1"
        (click)="next()"
        class="absolute top-1/2 right-2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full border bg-background/80 backdrop-blur-xs shadow-sm hover:bg-background disabled:opacity-40 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  `,
})
export class UiCarousel {
  readonly totalSlides = input<number>(1);
  readonly activeIndex = model<number>(0);

  prev() {
    if (this.activeIndex() > 0) this.activeIndex.update((i) => i - 1);
  }
  next() {
    if (this.activeIndex() < this.totalSlides() - 1) this.activeIndex.update((i) => i + 1);
  }
}

@Component({
  selector: 'ui-carousel-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[class]': 'computedClass()',
  },
})
export class UiCarouselItem {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('w-full shrink-0 grow-0 basis-full', this.class()),
  );
}
