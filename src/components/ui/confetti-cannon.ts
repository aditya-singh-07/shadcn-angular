import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

@Component({
  selector: 'ui-confetti-cannon',
  standalone: true,
  template: `
    <div class="relative inline-block">
      <button
        type="button"
        data-slot="confetti-cannon"
        (click)="fire()"
        [class]="computedClass()"
      >
        <ng-content>Celebrate</ng-content>
      </button>
      @for (p of particles(); track p.id) {
        <span
          aria-hidden="true"
          class="pointer-events-none absolute top-1/2 left-1/2 size-2 rounded-full transition-all duration-700 ease-out"
          [style.background-color]="p.color"
          [style.transform]="'translate(' + p.x + 'px, ' + p.y + 'px) scale(0.4)'"
          [style.opacity]="0"
        ></span>
      }
    </div>
  `,
})
export class ConfettiCannonComponent {
  readonly count = input<number>(18);
  readonly class = input<string>('');
  protected readonly particles = signal<Particle[]>([]);
  private nextId = 1;

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-8 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer',
      this.class()
    )
  );

  fire(): void {
    const batch: Particle[] = Array.from({ length: this.count() }, (_, i) => {
      const angle = (i / this.count()) * Math.PI * 2;
      const dist = 40 + (i % 4) * 18;
      return {
        id: this.nextId++,
        x: Math.round(Math.cos(angle) * dist),
        y: Math.round(Math.sin(angle) * dist - 20),
        color: COLORS[i % COLORS.length],
      };
    });
    this.particles.set(batch);
    setTimeout(() => this.particles.set([]), 700);
  }
}
