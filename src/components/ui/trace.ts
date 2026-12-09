import { Component, Directive, InjectionToken, computed, forwardRef, inject, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

export interface TraceSpan {
  id: string;
  name: string;
  durationMs: number;
  status?: 'ok' | 'error';
  depth?: number;
}

export type TraceStatus = 'running' | 'pending' | 'complete' | 'error';

@Component({
  selector: 'ui-trace',
  standalone: true,
  template: `
    <div data-slot="trace" [class]="computedClass()">
      @if (spans().length) {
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
      } @else {
        <ng-content />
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
    cn('flex w-full min-w-0 flex-col gap-2', this.class())
  );

  barWidth(ms: number): number {
    return Math.max(8, Math.round((ms / this.maxMs()) * 100));
  }
}

@Component({
  selector: 'ui-trace-line',
  standalone: true,
  template: `
    <div data-slot="trace-line" [attr.data-status]="status()" [class]="computedClass()">
      <span class="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
        @if (status() === 'running') {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 animate-spin text-primary"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
        } @else if (status() === 'error') {
          <span class="size-2 rounded-full bg-destructive"></span>
        } @else if (status() === 'complete') {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
        } @else {
          <span class="size-2 rounded-full bg-muted-foreground/40"></span>
        }
      </span>
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class TraceLineComponent {
  readonly status = input<TraceStatus>('pending');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex min-w-0 items-center gap-2 text-sm', this.class())
  );
}

@Directive({
  selector: 'ui-trace-title, [uiTraceTitle]',
  standalone: true,
  host: {
    'data-slot': 'trace-title',
    '[class]': 'computedClass()',
  },
})
export class TraceTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('truncate font-medium text-foreground', this.class())
  );
}

@Directive({
  selector: 'ui-trace-description, [uiTraceDescription]',
  standalone: true,
  host: {
    'data-slot': 'trace-description',
    '[class]': 'computedClass()',
  },
})
export class TraceDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('ml-auto shrink-0 font-mono text-xs text-muted-foreground tabular-nums', this.class())
  );
}

interface TraceCollapsibleCtx {
  open: () => boolean;
  toggle: () => void;
}

const TRACE_COLLAPSIBLE_CTX = new InjectionToken<TraceCollapsibleCtx>('TRACE_COLLAPSIBLE_CTX');

@Component({
  selector: 'ui-trace-collapsible',
  standalone: true,
  providers: [
    {
      provide: TRACE_COLLAPSIBLE_CTX,
      useFactory: (self: TraceCollapsibleComponent): TraceCollapsibleCtx => ({
        open: () => self.open(),
        toggle: () => self.open.update((v) => !v),
      }),
      deps: [forwardRef(() => TraceCollapsibleComponent)],
    },
  ],
  template: `
    <div data-slot="trace-collapsible" [attr.data-open]="open() ? '' : null" class="flex flex-col gap-1">
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class TraceCollapsibleComponent {
  readonly open = model<boolean>(false);
}

@Component({
  selector: 'ui-trace-collapsible-trigger',
  standalone: true,
  template: `
    <button
      type="button"
      data-slot="trace-collapsible-trigger"
      [attr.aria-expanded]="ctx.open()"
      (click)="ctx.toggle()"
      class="flex w-full items-center justify-between gap-2 rounded-md text-left outline-none hover:text-foreground cursor-pointer"
    >
      <ng-content />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150"
        [class.rotate-90]="ctx.open()"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  `,
  host: { class: 'contents' },
})
export class TraceCollapsibleTriggerComponent {
  protected readonly ctx = inject(TRACE_COLLAPSIBLE_CTX);
}

@Component({
  selector: 'ui-trace-collapsible-content',
  standalone: true,
  template: `
    @if (ctx.open()) {
      <div
        data-slot="trace-collapsible-content"
        class="ml-2 border-l border-border pl-4 py-1 text-xs text-muted-foreground animate-in fade-in-0 duration-150"
      >
        <ng-content />
      </div>
    }
  `,
  host: { class: 'contents' },
})
export class TraceCollapsibleContentComponent {
  protected readonly ctx = inject(TRACE_COLLAPSIBLE_CTX);
}
