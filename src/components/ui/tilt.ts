import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-tilt',
  standalone: true,
  template: `
    <div
      data-slot="tilt"
      (pointermove)="onMove($event)"
      (pointerleave)="reset()"
      [class]="computedClass()"
      [style.transform]="transform()"
      [style.transitionDuration.ms]="speed()"
    >
      <ng-content />
      @if (glare()) {
        <span
          data-slot="tilt-glare"
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay transition-opacity"
          [style.transitionDuration.ms]="speed()"
          [style.opacity]="active() ? glareOpacity() : 0"
          [style.background]="glareBackground()"
        ></span>
      }
    </div>
  `,
  host: {
    class: 'block',
  },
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

  private readonly rx = signal(0);
  private readonly ry = signal(0);
  private readonly gx = signal(50);
  private readonly gy = signal(50);
  protected readonly active = signal(false);

  protected readonly transform = computed(() => {
    const s = this.active() ? this.scale() : 1;
    return `perspective(${this.perspective()}px) rotateX(${this.rx()}deg) rotateY(${this.ry()}deg) scale3d(${s}, ${s}, ${s})`;
  });

  protected readonly glareBackground = computed(
    () => `radial-gradient(circle at ${this.gx()}% ${this.gy()}%, rgba(255,255,255,0.85), transparent 60%)`
  );

  protected readonly computedClass = computed(() =>
    cn('relative transition-transform ease-out will-change-transform [transform-style:preserve-3d]', this.class())
  );

  onMove(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const dir = this.reverse() ? -1 : 1;
    this.active.set(true);
    this.rx.set(Number((-py * this.maxTilt() * 2 * dir).toFixed(2)));
    this.ry.set(Number((px * this.maxTilt() * 2 * dir).toFixed(2)));
    this.gx.set(Math.round(((event.clientX - rect.left) / rect.width) * 100));
    this.gy.set(Math.round(((event.clientY - rect.top) / rect.height) * 100));
  }

  reset(): void {
    this.active.set(false);
    this.rx.set(0);
    this.ry.set(0);
  }
}
