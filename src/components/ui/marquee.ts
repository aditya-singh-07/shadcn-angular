import { Component, computed, inject, input, Injector } from '@angular/core';
import { cn } from '@/lib/utils';

export type MarqueeSide = 'left' | 'right' | 'top' | 'bottom';

const MARQUEE_FALLBACK = {
  vertical: () => false,
} as unknown as MarqueeComponent;


export type MarqueeEdgeSize = 'sm' | 'default' | 'lg';

const KEYFRAMES = '';

/**
 * Infinite marquee. Provide `<ui-marquee-content>` with items inside; the
 * track is duplicated automatically so the loop is seamless.
 */
@Component({
  selector: 'ui-marquee',
  standalone: true,
  template: `
    <div
      data-slot="marquee"
      [attr.data-orientation]="vertical() ? 'vertical' : 'horizontal'"
      [attr.data-side]="side()"
      [attr.data-paused]="paused() ? '' : null"
      [attr.data-pause-on-hover]="pauseOnHover() ? '' : null"
      [attr.data-reverse]="reverse() ? '' : null"
      [attr.tabindex]="pauseOnKeyboard() ? 0 : null"
      aria-live="off"
      [class]="computedClass()"
      [style.--marquee-duration]="durationSeconds() + 's'"
      [style.--marquee-gap]="gapCss()"
      [style.--marquee-delay]="delay() + 's'"
      [style.--marquee-loop-count]="loopCount() > 0 ? loopCount() : 'infinite'"
      [style.--marquee-direction]="directionReversed() ? 'reverse' : 'normal'"
      (keydown)="onKeydown($event)"
    >
      <ng-content />
    </div>
  `,
  styles: [
    `
      @keyframes ui-marquee-x { to { transform: translateX(calc((-50% - var(--marquee-gap) / 2) * var(--marquee-rtl, 1))); } }
      @keyframes ui-marquee-y { to { transform: translateY(calc(-50% - var(--marquee-gap) / 2)); } }
    `,
  ],
  host: { class: 'contents' },
})
export class MarqueeComponent {
  readonly side = input<MarqueeSide>('left');
  readonly speed = input<number>(50);
  readonly delay = input<number>(0);
  readonly loopCount = input<number>(0);
  readonly gap = input<string | number>('1rem');
  readonly autoFill = input<boolean>(false);
  readonly pauseOnHover = input<boolean>(false);
  readonly pauseOnKeyboard = input<boolean>(false);
  readonly reverse = input<boolean>(false);
  readonly paused = input<boolean>(false);
  readonly class = input<string>('');

  readonly vertical = computed(() => this.side() === 'top' || this.side() === 'bottom');
  protected readonly gapCss = computed(() => (typeof this.gap() === 'number' ? `${this.gap()}px` : this.gap()));
  protected readonly durationSeconds = computed(() => (Math.max(1, this.speed()) > 0 ? 2000 / Math.max(1, this.speed()) : 20));
  protected readonly directionReversed = computed(() => {
    const base = this.side() === 'right' || this.side() === 'bottom';
    return base !== this.reverse();
  });

  protected readonly computedClass = computed(() =>
    cn(
      'group/marquee relative flex w-full overflow-hidden rounded-md outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] motion-reduce:overflow-auto',
      this.vertical() ? 'flex-col' : 'min-w-0 [contain:inline-size]',
      this.class(),
    ),
  );

  protected onKeydown(e: KeyboardEvent): void {
    if (!this.pauseOnKeyboard() || e.key !== ' ' || e.target !== e.currentTarget) return;
    e.preventDefault();
  }
}

/** The scrolling track. Duplicates its projected items for a seamless loop. */
@Component({
  selector: 'ui-marquee-content',
  standalone: true,
  template: `
    <div
      data-slot="marquee-content"
      [attr.data-orientation]="marquee.vertical() ? 'vertical' : 'horizontal'"
      [class]="computedClass()"
    >
      <div class="flex shrink-0" [class]="copyClass()"><ng-content /></div>
      <div class="flex shrink-0" [class]="copyClass()" data-clone aria-hidden="true"><ng-content /></div>
    </div>
  `,
  host: { class: 'contents' },
})
export class MarqueeContentComponent {
  readonly class = input<string>('');
  private readonly injector = inject(Injector);
  protected readonly marquee = this.injector.get(MarqueeComponent, MARQUEE_FALLBACK);

  protected readonly computedClass = computed(() => {
    const v = this.marquee.vertical();
    return cn(
      'flex shrink-0 gap-(--marquee-gap) [animation-delay:var(--marquee-delay)] [animation-direction:var(--marquee-direction)] [animation-duration:var(--marquee-duration)] [animation-iteration-count:var(--marquee-loop-count)] [animation-timing-function:linear]',
      v ? 'absolute inset-x-0 top-0 h-max flex-col [animation-name:ui-marquee-y]' : 'w-max [animation-name:ui-marquee-x]',
      'group-data-[paused]/marquee:[animation-play-state:paused] group-data-[pause-on-hover]/marquee:group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none',
      this.class(),
    );
  });

  protected copyClass(): string {
    return cn('gap-(--marquee-gap)', this.marquee.vertical() ? 'flex-col' : '');
  }
}

@Component({
  selector: 'ui-marquee-item',
  standalone: true,
  template: `<div data-slot="marquee-item" class="shrink-0"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MarqueeItemComponent {}

@Component({
  selector: 'ui-marquee-edge',
  standalone: true,
  template: `<div data-slot="marquee-edge" [attr.data-side]="side()" [attr.data-size]="size()" class="hidden"></div>`,
  host: { class: 'contents' },
})
export class MarqueeEdgeComponent {
  readonly side = input<MarqueeSide>('left');
  readonly size = input<MarqueeEdgeSize>('default');
}

