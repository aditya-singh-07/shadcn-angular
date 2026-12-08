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
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block [perspective:1000px]',
  },
})
export class TiltComponent {
  readonly maxTilt = input<number>(12);
  readonly class = input<string>('');

  private readonly rx = signal(0);
  private readonly ry = signal(0);

  protected readonly transform = computed(
    () => `rotateX(${this.rx()}deg) rotateY(${this.ry()}deg)`
  );

  protected readonly computedClass = computed(() =>
    cn('transition-transform duration-150 ease-out will-change-transform', this.class())
  );

  onMove(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    this.rx.set(Number((-py * this.maxTilt() * 2).toFixed(2)));
    this.ry.set(Number((px * this.maxTilt() * 2).toFixed(2)));
  }

  reset(): void {
    this.rx.set(0);
    this.ry.set(0);
  }
}
