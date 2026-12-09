import { Component, afterNextRender, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface ChartDatum {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'ui-chart',
  standalone: true,
  template: `
    <div data-slot="chart" [class]="computedClass()">
      <div class="relative flex h-[196px] w-full items-end gap-4 pt-4">
        @for (item of data(); track item.label; let i = $index) {
          <div
            class="group relative flex h-full flex-1 flex-col items-center justify-end"
            (mouseenter)="hoveredIndex.set(i)"
            (mouseleave)="hoveredIndex.set(null)"
          >
            <!-- Recharts-style hover cursor band -->
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-x-1 inset-y-0 rounded-sm bg-muted/50 opacity-0 transition-opacity duration-150"
              [class.opacity-100]="hoveredIndex() === i"
            ></div>

            <!-- ChartTooltipContent -->
            @if (hoveredIndex() === i) {
              <div
                class="pointer-events-none absolute top-2 z-20 grid min-w-32 items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl animate-in fade-in-0 zoom-in-95 duration-100"
              >
                <div class="font-medium text-foreground">{{ item.label }}</div>
                <div class="flex items-center justify-between gap-4">
                  <div class="flex items-center gap-1.5">
                    <span
                      class="size-2.5 shrink-0 rounded-[2px]"
                      [style.background-color]="item.color || 'var(--chart-1)'"
                    ></span>
                    <span class="text-muted-foreground">{{ seriesLabel() }}</span>
                  </div>
                  <span class="font-mono font-medium text-foreground tabular-nums">
                    {{ item.value.toLocaleString() }}
                  </span>
                </div>
              </div>
            }

            <!-- Animated Bar -->
            <div class="relative z-10 flex h-full w-full items-end justify-center px-2">
              <div
                class="w-full rounded-t-[4px] transition-[height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                [style.height.%]="mounted() ? barHeight(item.value) : 0"
                [style.transitionDelay.ms]="i * 45"
                [style.background-color]="item.color || 'var(--chart-1)'"
              ></div>
            </div>
          </div>
        }
      </div>

      <!-- XAxis (tickLine=false, axisLine=false) -->
      <div class="mt-2 flex items-center gap-4">
        @for (item of data(); track item.label) {
          <div class="flex-1 truncate text-center text-xs text-muted-foreground">
            {{ item.label }}
          </div>
        }
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ChartComponent {
  readonly data = input<ChartDatum[]>([]);
  readonly seriesLabel = input<string>('Visitors');
  readonly class = input<string>('');

  protected readonly hoveredIndex = signal<number | null>(null);
  protected readonly mounted = signal<boolean>(false);

  constructor() {
    afterNextRender(() => {
      if (typeof requestAnimationFrame !== 'undefined') {
        requestAnimationFrame(() => this.mounted.set(true));
      } else {
        this.mounted.set(true);
      }
    });
  }

  private readonly maxVal = computed(() =>
    Math.max(1, ...this.data().map((d) => d.value))
  );

  protected readonly computedClass = computed(() =>
    cn('flex h-[220px] w-full flex-col justify-center text-xs', this.class())
  );

  barHeight(val: number): number {
    return Math.max(4, Math.round((val / this.maxVal()) * 100));
  }
}
