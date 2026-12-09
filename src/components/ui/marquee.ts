import {
  Component,
  ElementRef,
  Injector,
  ViewChild,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

export type MarqueeSide = 'left' | 'right' | 'top' | 'bottom';

const MARQUEE_FALLBACK = {
  vertical: () => false,
} as unknown as MarqueeComponent;

export type MarqueeEdgeSize = 'sm' | 'default' | 'lg';

@Component({
  selector: 'ui-marquee',
  standalone: true,
  template: `
    <div
      data-slot="marquee"
      [attr.data-orientation]="vertical() ? 'vertical' : 'horizontal'"
      [attr.data-side]="side()"
      [attr.data-paused]="isPaused() ? '' : null"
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
  host: { class: 'block w-full' },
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

  private readonly userPaused = signal(false);
  readonly isPaused = computed(() => this.paused() || this.userPaused());
  readonly vertical = computed(() => this.side() === 'top' || this.side() === 'bottom');
  protected readonly gapCss = computed(() =>
    typeof this.gap() === 'number' ? `${this.gap()}px` : this.gap()
  );
  protected readonly durationSeconds = computed(() =>
    Math.max(1, this.speed()) > 0 ? 2000 / Math.max(1, this.speed()) : 20
  );
  protected readonly directionReversed = computed(() => {
    const base = this.side() === 'right' || this.side() === 'bottom';
    return base !== this.reverse();
  });

  protected readonly computedClass = computed(() =>
    cn(
      'group/marquee relative flex w-full overflow-hidden rounded-md outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] motion-reduce:overflow-auto',
      this.vertical() ? 'flex-col' : 'min-w-0 [contain:inline-size]',
      this.class()
    )
  );

  protected onKeydown(e: KeyboardEvent): void {
    if (!this.pauseOnKeyboard() || e.key !== ' ' || e.target !== e.currentTarget) return;
    e.preventDefault();
    this.userPaused.update((p) => !p);
  }
}

@Component({
  selector: 'ui-marquee-content',
  standalone: true,
  template: `
    <div
      data-slot="marquee-content"
      [attr.data-orientation]="marquee.vertical() ? 'vertical' : 'horizontal'"
      [class]="computedClass()"
    >
      <div #primaryCopy class="flex shrink-0" [class]="copyClass()"><ng-content /></div>
      <div #cloneCopy class="flex shrink-0" [class]="copyClass()" data-clone aria-hidden="true"></div>
    </div>
  `,
  host: { class: 'contents' },
})
export class MarqueeContentComponent {
  @ViewChild('primaryCopy', { static: true }) primaryCopy!: ElementRef<HTMLElement>;
  @ViewChild('cloneCopy', { static: true }) cloneCopy!: ElementRef<HTMLElement>;

  readonly class = input<string>('');
  private readonly injector = inject(Injector);
  protected readonly marquee = this.injector.get(MarqueeComponent, MARQUEE_FALLBACK);

  constructor() {
    afterNextRender(() => {
      const src = this.primaryCopy?.nativeElement;
      const dst = this.cloneCopy?.nativeElement;
      if (!src || !dst) return;
      dst.innerHTML = '';
      for (const child of Array.from(src.children)) {
        dst.appendChild(child.cloneNode(true));
      }
    });
  }

  protected readonly computedClass = computed(() => {
    const v = this.marquee.vertical();
    return cn(
      'flex shrink-0 gap-(--marquee-gap) [animation-delay:var(--marquee-delay)] [animation-direction:var(--marquee-direction)] [animation-duration:var(--marquee-duration)] [animation-iteration-count:var(--marquee-loop-count)] [animation-timing-function:linear]',
      v ? 'absolute inset-x-0 top-0 h-max flex-col [animation-name:ui-marquee-y]' : 'w-max [animation-name:ui-marquee-x]',
      'group-data-[paused]/marquee:[animation-play-state:paused] group-data-[pause-on-hover]/marquee:group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none',
      this.class()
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
  template: `<div data-slot="marquee-edge" [attr.data-side]="side()" [attr.data-size]="size()" [class]="computedClass()"></div>`,
  host: { class: 'contents' },
})
export class MarqueeEdgeComponent {
  readonly side = input<MarqueeSide>('left');
  readonly size = input<MarqueeEdgeSize>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() => {
    const s = this.side();
    const sz = this.size() === 'sm' ? 'w-8' : this.size() === 'lg' ? 'w-24' : 'w-16';
    const sideCls =
      s === 'right'
        ? `inset-y-0 right-0 ${sz} bg-gradient-to-l from-background to-transparent`
        : s === 'top'
          ? 'inset-x-0 top-0 h-12 bg-gradient-to-b from-background to-transparent'
          : s === 'bottom'
            ? 'inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent'
            : `inset-y-0 left-0 ${sz} bg-gradient-to-r from-background to-transparent`;
    return cn('pointer-events-none absolute z-10', sideCls, this.class());
  });
}
