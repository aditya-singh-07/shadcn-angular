import {
  Component,
  ElementRef,
  OnDestroy,
  ViewEncapsulation,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

const KEYFRAMES = '@keyframes ui-beam{from{stroke-dashoffset:var(--beam-from)}to{stroke-dashoffset:var(--beam-to)}}';

let BEAM_UID = 0;

interface Geometry {
  d: string;
  width: number;
  height: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Draws a line between two elements and sends a light pulse along it.
 * Pass the container (relative) and the from/to elements via element inputs.
 */
@Component({
  selector: 'ui-animated-beam',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <svg
      aria-hidden="true"
      data-slot="animated-beam"
      [attr.width]="geometry().width"
      [attr.height]="geometry().height"
      [attr.viewBox]="'0 0 ' + geometry().width + ' ' + geometry().height"
      fill="none"
      [class]="computedClass()"
    >
      <defs>
        <linearGradient
          [attr.id]="gradientId"
          gradientUnits="userSpaceOnUse"
          [attr.x1]="reverse() ? geometry().x2 : geometry().x1"
          [attr.y1]="reverse() ? geometry().y2 : geometry().y1"
          [attr.x2]="reverse() ? geometry().x1 : geometry().x2"
          [attr.y2]="reverse() ? geometry().y1 : geometry().y2"
        >
          <stop offset="0" [attr.stop-color]="gradientStartColor()" />
          <stop offset="1" [attr.stop-color]="gradientStopColor()" />
        </linearGradient>
      </defs>
      <path
        [attr.d]="geometry().d"
        [attr.stroke]="pathColor()"
        [attr.stroke-width]="pathWidth()"
        [attr.stroke-opacity]="pathOpacity()"
        stroke-linecap="round"
      />
      <path
        [attr.d]="geometry().d"
        pathLength="100"
        [attr.stroke]="'url(#' + gradientId + ')'"
        [attr.stroke-width]="pathWidth()"
        stroke-linecap="round"
        [attr.stroke-dasharray]="beamLength() + ' ' + (100 - beamLength() + 100)"
        class="motion-reduce:hidden"
        [style.stroke-dashoffset]="range().from"
        [style.animation]="'ui-beam ' + duration() + 's linear ' + delay() + 's infinite'"
        [style.--beam-from]="range().from"
        [style.--beam-to]="range().to"
      ></path>
    </svg>
  `,
  host: { class: 'contents' },
})
export class AnimatedBeamComponent implements OnDestroy {
  readonly containerRef = input<HTMLElement | null>(null);
  readonly fromRef = input<HTMLElement | null>(null);
  readonly toRef = input<HTMLElement | null>(null);
  readonly curvature = input<number>(0);
  readonly reverse = input<boolean>(false);
  readonly duration = input<number>(2);
  readonly delay = input<number>(0);
  readonly beamLength = input<number>(20);
  readonly pathColor = input<string>('var(--muted-foreground)');
  readonly pathWidth = input<number>(2);
  readonly pathOpacity = input<number>(0.2);
  readonly gradientStartColor = input<string>('var(--color-violet-500)');
  readonly gradientStopColor = input<string>('var(--color-sky-400)');
  readonly startXOffset = input<number>(0);
  readonly startYOffset = input<number>(0);
  readonly endXOffset = input<number>(0);
  readonly endYOffset = input<number>(0);
  readonly class = input<string>('');

  protected readonly gradientId = `beam-${BEAM_UID++}`;
  protected readonly geometry = signal<Geometry>({ d: '', width: 0, height: 0, x1: 0, y1: 0, x2: 0, y2: 0 });

  protected readonly computedClass = computed(() =>
    cn('pointer-events-none absolute inset-0 overflow-visible', this.class()),
  );

  protected readonly range = computed(() =>
    this.reverse()
      ? { from: -100, to: this.beamLength() }
      : { from: this.beamLength(), to: -100 },
  );

  private observer: ResizeObserver | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      this.injectKeyframes();
      afterNextRender(() => this.attach());
    }
  }

  private attach(): void {
    const container = this.containerRef();
    const from = this.fromRef();
    const to = this.toRef();
    if (!container || !from || !to) return;
    const update = () => {
      const box = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const x1 = a.left - box.left + a.width / 2 + this.startXOffset();
      const y1 = a.top - box.top + a.height / 2 + this.startYOffset();
      const x2 = b.left - box.left + b.width / 2 + this.endXOffset();
      const y2 = b.top - box.top + b.height / 2 + this.endYOffset();
      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2 - this.curvature();
      this.geometry.set({
        d: `M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}`,
        width: box.width,
        height: box.height,
        x1, y1, x2, y2,
      });
    };
    update();
    this.observer = new ResizeObserver(update);
    [container, from, to].forEach((el) => this.observer!.observe(el));
  }

  private injectKeyframes(): void {
    if (document.getElementById('ui-animated-beam-keyframes')) return;
    const style = document.createElement('style');
    style.id = 'ui-animated-beam-keyframes';
    style.textContent = KEYFRAMES;
    document.head.appendChild(style);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
