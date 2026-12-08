import { Component, computed, input } from '@angular/core';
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
      <div class="flex h-36 items-end gap-2 pt-4">
        @for (item of data(); track item.label) {
          <div class="group flex flex-1 flex-col items-center gap-1.5">
            <div class="relative flex h-28 w-full items-end justify-center">
              <div
                class="w-full max-w-8 rounded-t-md transition-all duration-300 group-hover:opacity-80"
                [style.height.%]="barHeight(item.value)"
                [style.background-color]="item.color || 'var(--chart-1)'"
                [attr.title]="item.label + ': ' + item.value"
              ></div>
            </div>
            <span class="text-[11px] text-muted-foreground truncate max-w-full">{{ item.label }}</span>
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
  readonly class = input<string>('');

  private readonly maxVal = computed(() =>
    Math.max(1, ...this.data().map((d) => d.value))
  );

  protected readonly computedClass = computed(() =>
    cn('rounded-xl border bg-card p-4 text-card-foreground', this.class())
  );

  barHeight(val: number): number {
    return Math.max(4, Math.round((val / this.maxVal()) * 100));
  }
}
