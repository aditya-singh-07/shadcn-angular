import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

export interface TraceSpan {
  id: string;
  name: string;
  durationMs: number;
  status?: 'ok' | 'error';
  depth?: number;
}

@Component({
  selector: 'ui-trace',
  standalone: true,
  template: `
    <div data-slot="trace" [class]="computedClass()">
      @for (span of spans(); track span.id) {
        <div
          class="flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-xs hover:bg-muted/50"
          [style.padding-left.px]="10 + (span.depth || 0) * 16"
        >
          <span
            [class]="
              'size-2 shrink-0 rounded-full ' +
              (span.status === 'error' ? 'bg-destructive' : 'bg-success')
            "
          ></span>
          <span class="flex-1 truncate font-mono">{{ span.name }}</span>
          <div class="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
            <div
              class="h-full rounded-full bg-primary"
              [style.width.%]="barWidth(span.durationMs)"
            ></div>
          </div>
          <span class="w-12 text-right font-mono text-muted-foreground tabular-nums">
            {{ span.durationMs }}ms
          </span>
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class TraceComponent {
  readonly spans = input<TraceSpan[]>([]);
  readonly class = input<string>('');

  private readonly maxMs = computed(() =>
    Math.max(1, ...this.spans().map((s) => s.durationMs))
  );

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-0.5 rounded-xl border bg-card p-2 text-card-foreground', this.class())
  );

  barWidth(ms: number): number {
    return Math.max(8, Math.round((ms / this.maxMs()) * 100));
  }
}
