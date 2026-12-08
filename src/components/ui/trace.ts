import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

export type TraceStatus = 'running' | 'error' | 'pending';

/** Container for a chain of trace lines (agent/step timelines). */
@Component({
  selector: 'ui-trace',
  standalone: true,
  template: `<div data-slot="trace" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class TraceComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none',
      this.class(),
    ),
  );
}

/** A single trace line with an optional status. */
@Component({
  selector: 'ui-trace-line',
  standalone: true,
  template: `<span data-slot="trace-line" [attr.data-status]="status()" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class TraceLineComponent {
  readonly status = input<TraceStatus | undefined>(undefined);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors data-[status=error]:text-destructive data-[status=pending]:opacity-60',
      this.class(),
    ),
  );
}

/** Icon slot for a trace line. */
@Component({
  selector: 'ui-trace-icon',
  standalone: true,
  template: `<span data-slot="trace-icon" aria-hidden="true" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class TraceIconComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

/** Truncated title for a trace line. */
@Component({
  selector: 'ui-trace-title',
  standalone: true,
  template: `<span data-slot="trace-title" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class TraceTitleComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('min-w-0 truncate', this.class()));
}

/** Right-aligned description (often a duration) for a trace line. */
@Component({
  selector: 'ui-trace-description',
  standalone: true,
  template: `<span data-slot="trace-description" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class TraceDescriptionComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('shrink-0 text-muted-foreground/70 tabular-nums', this.class()),
  );
}
