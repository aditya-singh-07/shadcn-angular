import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-carousel',
  standalone: true,
  template: `
    <div
      role="region"
      aria-roledescription="carousel"
      data-slot="carousel"
      [class]="computedClass()"
    >
      <div class="overflow-hidden rounded-xl">
        <div
          class="flex transition-transform duration-300 ease-out"
          [style.transform]="'translateX(-' + activeIndex() * 100 + '%)'"
        >
          @for (item of items(); track $index) {
            <div class="w-full shrink-0">
              <div class="flex aspect-video items-center justify-center rounded-xl border bg-muted/40 p-6 text-sm font-medium">
                {{ item }}
              </div>
            </div>
          }
          <ng-content />
        </div>
      </div>

      @if (totalCount() > 1) {
        <button
          type="button"
          (click)="prev()"
          [disabled]="!loop() && activeIndex() === 0"
          aria-label="Previous slide"
          class="absolute top-1/2 left-2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button
          type="button"
          (click)="next()"
          [disabled]="!loop() && activeIndex() >= totalCount() - 1"
          aria-label="Next slide"
          class="absolute top-1/2 right-2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        <div class="mt-2 flex items-center justify-center gap-1.5">
          @for (dot of dots(); track $index) {
            <button
              type="button"
              (click)="activeIndex.set($index)"
              [attr.aria-label]="'Go to slide ' + ($index + 1)"
              [class]="
                'h-1.5 rounded-full transition-all cursor-pointer ' +
                (activeIndex() === $index ? 'w-4 bg-primary' : 'w-1.5 bg-muted-foreground/30')
              "
            ></button>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class CarouselComponent {
  readonly items = input<string[]>([]);
  readonly activeIndex = model<number>(0);
  readonly loop = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly totalCount = computed(() => this.items().length);
  protected readonly dots = computed(() => Array.from({ length: this.totalCount() }));

  protected readonly computedClass = computed(() =>
    cn('relative w-full', this.class())
  );

  prev(): void {
    const count = this.totalCount();
    if (count === 0) return;
    if (this.activeIndex() > 0) {
      this.activeIndex.update((i) => i - 1);
    } else if (this.loop()) {
      this.activeIndex.set(count - 1);
    }
  }

  next(): void {
    const count = this.totalCount();
    if (count === 0) return;
    if (this.activeIndex() < count - 1) {
      this.activeIndex.update((i) => i + 1);
    } else if (this.loop()) {
      this.activeIndex.set(0);
    }
  }
}
