import { Component, ElementRef, computed, inject, input } from '@angular/core';
import { cn } from '@/lib/utils';

/** 3D tilt container that follows the pointer; values are written to CSS vars. */
@Component({
  selector: 'ui-tilt',
  standalone: true,
  template: `
    <div
      data-slot="tilt"
      (pointermove)="handleMove($event)"
      (pointerleave)="handleLeave($event)"
      [class]="computedClass()"
      [style.transform]="'perspective(' + perspective() + 'px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) scale(var(--tilt-scale, 1))'"
      [style.transition]="'transform ' + speed() + 'ms cubic-bezier(0.03, 0.98, 0.52, 0.99)'"
    >
      <ng-content />
      @if (glare()) {
        <span
          data-slot="tilt-glare"
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
          [style.background]="'radial-gradient(circle at var(--tilt-glare-x, 50%) var(--tilt-glare-y, 50%), rgb(255 255 255 / 0.9), transparent 60%)'"
          [style.opacity]="'var(--tilt-glare, 0)'"
          [style.transition]="'opacity ' + speed() + 'ms ease-out'"
        ></span>
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class TiltComponent {
  readonly maxTilt = input<number>(10);
  readonly perspective = input<number>(900);
  readonly scale = input<number>(1.02);
  readonly glare = input<boolean>(false);
  readonly glareOpacity = input<number>(0.25);
  readonly reverse = input<boolean>(false);
  readonly speed = input<number>(400);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('relative [transform-style:preserve-3d]', this.class()),
  );

  private readonly host = inject(ElementRef<HTMLElement>);

  protected handleMove(event: PointerEvent): void {
    const el = this.host.nativeElement.querySelector('[data-slot="tilt"]') as HTMLElement | null;
    if (!el || event.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const direction = this.reverse() ? -1 : 1;
    const max = this.maxTilt();
    el.style.setProperty('--tilt-x', `${(0.5 - py) * 2 * max * direction}deg`);
    el.style.setProperty('--tilt-y', `${(px - 0.5) * 2 * max * direction}deg`);
    el.style.setProperty('--tilt-scale', String(this.scale()));
    el.style.setProperty('--tilt-glare-x', `${px * 100}%`);
    el.style.setProperty('--tilt-glare-y', `${py * 100}%`);
    el.style.setProperty('--tilt-glare', String(this.glareOpacity()));
  }

  protected handleLeave(_event: PointerEvent): void {
    const el = this.host.nativeElement.querySelector('[data-slot="tilt"]') as HTMLElement | null;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--tilt-glare', '0');
  }
}
