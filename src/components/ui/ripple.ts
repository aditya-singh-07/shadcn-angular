import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  input,
} from '@angular/core';
import { cn } from '@/lib/utils';

const KEYFRAMES =
  '@keyframes ui-ripple{from{transform:translate(-50%,-50%) scale(0);opacity:var(--ripple-opacity)}to{transform:translate(-50%,-50%) scale(1);opacity:0}}';

/**
 * Draws a wave from the click point of its parent. The parent must be
 * `relative` and `overflow-hidden`. Keyboard activation (Enter/Space) spawns
 * from the center. Honours prefers-reduced-motion.
 */
@Component({
  selector: 'ui-ripple',
  standalone: true,
  template: `<span data-slot="ripple" aria-hidden="true" [class]="computedClass()"></span>`,
  host: { class: 'contents' },
})
export class RippleComponent implements OnDestroy {
  readonly color = input<string>('currentColor');
  readonly duration = input<number>(600);
  readonly opacity = input<number>(0.25);
  readonly centered = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]', this.class()),
  );

  private readonly host = inject(ElementRef<HTMLElement>);
  private target: HTMLElement | null = null;
  private cleanup: Array<() => void> = [];

  constructor() {
    if (typeof document !== 'undefined') {
      this.injectKeyframes();
      afterNextRender(() => {
        const layer = this.host.nativeElement.querySelector('[data-slot="ripple"]') as HTMLElement | null;
        if (!layer || this.disabled()) return;
        this.target = layer.parentElement;
        if (!this.target) return;

        const onPointerDown = (event: PointerEvent) => {
          if (event.button !== 0) return;
          const rect = this.target!.getBoundingClientRect();
          if (this.centered()) this.spawn(rect.width / 2, rect.height / 2, layer);
          else this.spawn(event.clientX - rect.left, event.clientY - rect.top, layer);
        };
        const onKeyDown = (event: KeyboardEvent) => {
          if (event.target !== this.target || event.repeat) return;
          if (event.key !== 'Enter' && event.key !== ' ') return;
          const rect = this.target!.getBoundingClientRect();
          this.spawn(rect.width / 2, rect.height / 2, layer);
        };
        this.target.addEventListener('pointerdown', onPointerDown);
        this.target.addEventListener('keydown', onKeyDown);
        this.cleanup.push(() => {
          this.target?.removeEventListener('pointerdown', onPointerDown);
          this.target?.removeEventListener('keydown', onKeyDown);
        });
      });
    }
  }

  private spawn(x: number, y: number, layer: HTMLElement): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = this.target!;
    const rect = target.getBoundingClientRect();
    const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
    const wave = document.createElement('span');
    wave.setAttribute('data-slot', 'ripple-wave');
    wave.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${radius * 2}px;height:${radius * 2}px;border-radius:9999px;background:${this.color()};pointer-events:none;--ripple-opacity:${this.opacity()};animation:ui-ripple ${this.duration()}ms ease-out forwards`;
    layer.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }

  private injectKeyframes(): void {
    if (document.getElementById('ui-ripple-keyframes')) return;
    const style = document.createElement('style');
    style.id = 'ui-ripple-keyframes';
    style.textContent = KEYFRAMES;
    document.head.appendChild(style);
  }

  ngOnDestroy(): void {
    this.cleanup.forEach((fn) => fn());
  }
}
