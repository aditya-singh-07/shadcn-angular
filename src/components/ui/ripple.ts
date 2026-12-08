import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

interface RippleWave {
  id: number;
  x: number;
  y: number;
  size: number;
}

@Component({
  selector: 'ui-ripple',
  standalone: true,
  template: `
    <div
      data-slot="ripple"
      [class]="computedClass()"
      (pointerdown)="spawn($event)"
    >
      <ng-content />
      @for (wave of waves(); track wave.id) {
        <span
          aria-hidden="true"
          class="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-20 animate-ping"
          [style.left.px]="wave.x"
          [style.top.px]="wave.y"
          [style.width.px]="wave.size"
          [style.height.px]="wave.size"
        ></span>
      }
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class RippleComponent {
  readonly class = input<string>('');
  protected readonly waves = signal<RippleWave[]>([]);
  private nextId = 1;

  protected readonly computedClass = computed(() =>
    cn('relative overflow-hidden cursor-pointer select-none', this.class())
  );

  spawn(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.6;
    const id = this.nextId++;
    this.waves.update((list) => [
      ...list,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top, size },
    ]);
    setTimeout(() => {
      this.waves.update((list) => list.filter((w) => w.id !== id));
    }, 550);
  }
}
