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

/* ---- Composable carousel family (mirrors source `carousel`, scroll-snap based) ---- */

import {
  Directive,
  ElementRef,
  InjectionToken,
  ViewChild,
  afterNextRender,
  forwardRef,
  inject,
  signal,
} from '@angular/core';

interface CarouselCtx {
  orientation: () => 'horizontal' | 'vertical';
  scrollPrev: () => void;
  scrollNext: () => void;
  register: (viewport: HTMLElement) => void;
}

export const CAROUSEL_CTX = new InjectionToken<CarouselCtx>('CAROUSEL_CTX');

@Component({
  selector: 'ui-carousel-root',
  standalone: true,
  template: `<div
    role="region"
    aria-roledescription="carousel"
    data-slot="carousel"
    [class]="computedClass()"
    (keydown)="onKeydown($event)"
  ><ng-content /></div>`,
  providers: [
    {
      provide: CAROUSEL_CTX,
      useFactory: (self: CarouselRootComponent): CarouselCtx => ({
        orientation: () => self.orientation(),
        scrollPrev: () => self.scrollPrev(),
        scrollNext: () => self.scrollNext(),
        register: (el: HTMLElement) => self.setViewport(el),
      }),
      deps: [forwardRef(() => CarouselRootComponent)],
    },
  ],
  host: { class: 'contents' },
})
export class CarouselRootComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly class = input<string>('');
  protected viewport: HTMLElement | null = null;
  protected readonly canPrev = signal(false);
  protected readonly canNext = signal(false);

  protected readonly computedClass = computed(() => cn('relative', this.class()));

  setViewport(el: HTMLElement): void {
    this.viewport = el;
    el.addEventListener('scroll', () => this.sync(), { passive: true });
    afterNextRender(() => this.sync());
  }

  private sync(): void {
    if (!this.viewport) return;
    const v = this.viewport;
    if (this.orientation() === 'horizontal') {
      this.canPrev.set(v.scrollLeft > 1);
      this.canNext.set(v.scrollLeft + v.clientWidth < v.scrollWidth - 1);
    } else {
      this.canPrev.set(v.scrollTop > 1);
      this.canNext.set(v.scrollTop + v.clientHeight < v.scrollHeight - 1);
    }
  }

  scrollPrev(): void {
    if (!this.viewport) return;
    const dx = this.orientation() === 'horizontal' ? -this.viewport.clientWidth : 0;
    const dy = this.orientation() === 'vertical' ? -this.viewport.clientHeight : 0;
    this.viewport.scrollBy({ left: dx, top: dy, behavior: 'smooth' });
  }

  scrollNext(): void {
    if (!this.viewport) return;
    const dx = this.orientation() === 'horizontal' ? this.viewport.clientWidth : 0;
    const dy = this.orientation() === 'vertical' ? this.viewport.clientHeight : 0;
    this.viewport.scrollBy({ left: dx, top: dy, behavior: 'smooth' });
  }

  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.scrollPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.scrollNext();
    }
  }
}

@Component({
  selector: 'ui-carousel-content',
  standalone: true,
  template: `<div #vp class="overflow-hidden" data-slot="carousel-content"><div [class]="trackClass()"><ng-content /></div></div>`,
  host: { class: 'contents' },
})
export class CarouselContentComponent {
  @ViewChild('vp', { static: true }) vp!: ElementRef<HTMLElement>;
  protected readonly ctx = inject(CAROUSEL_CTX, { optional: true });
  readonly class = input<string>('');

  constructor() {
    afterNextRender(() => {
      if (this.ctx) {
        this.vp.nativeElement.classList.add('overflow-visible');
        this.ctx.register(this.vp.nativeElement);
      }
    });
  }

  protected readonly trackClass = computed(() => {
    const vertical = this.ctx?.orientation() === 'vertical';
    return cn(
      'flex snap-x snap-mandatory overflow-x-auto scroll-smooth',
      vertical ? 'flex-col -mt-4 snap-y' : '-ml-4',
      this.class(),
    );
  });
}

@Directive({
  selector: 'ui-carousel-item, [uiCarouselItem]',
  standalone: true,
  host: {
    role: 'group',
    'aria-roledescription': 'slide',
    'data-slot': 'carousel-item',
    '[class]': 'computedClass()',
  },
})
export class CarouselItemDirective {
  private readonly ctx = inject(CAROUSEL_CTX, { optional: true });
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => {
    const vertical = this.ctx?.orientation() === 'vertical';
    return cn('min-w-0 shrink-0 grow-0 basis-full snap-start', vertical ? 'pt-4' : 'pl-4', this.class());
  });
}

@Component({
  selector: 'ui-carousel-previous',
  standalone: true,
  template: `<button type="button" (click)="ctx?.scrollPrev()" aria-label="Previous slide" [class]="computedClass()"><ng-content /><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m15 18-6-6 6-6"/></svg></button>`,
  host: { class: 'contents' },
})
export class CarouselPreviousComponent {
  protected readonly ctx = inject(CAROUSEL_CTX, { optional: true });
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'absolute top-1/2 left-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-muted cursor-pointer',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-carousel-next',
  standalone: true,
  template: `<button type="button" (click)="ctx?.scrollNext()" aria-label="Next slide" [class]="computedClass()"><ng-content /><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m9 18 6-6-6-6"/></svg></button>`,
  host: { class: 'contents' },
})
export class CarouselNextComponent {
  protected readonly ctx = inject(CAROUSEL_CTX, { optional: true });
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-muted cursor-pointer',
      this.class(),
    ),
  );
}

import { forwardRef as fwdRefCarousel } from '@angular/core';
const forwardRefAlias = fwdRefCarousel;
void forwardRefAlias;
