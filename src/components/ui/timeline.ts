import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

export interface TimelineEntry {
  title: string;
  time?: string;
  description?: string;
  status?: 'complete' | 'current' | 'upcoming';
}

@Component({
  selector: 'ui-timeline',
  standalone: true,
  template: `
    <div
      data-slot="timeline"
      [attr.data-horizontal]="orientation() === 'horizontal' ? '' : null"
      [class]="computedClass()"
    >
      @if (items().length) {
        @for (entry of items(); track $index) {
          <div
            data-slot="timeline-item"
            [attr.data-last]="$index === items().length - 1 ? '' : null"
            [attr.data-horizontal]="orientation() === 'horizontal' ? '' : null"
            class="group/timeline-item relative flex flex-col gap-0.5 rounded-sm ps-9 pb-8 outline-none focus-visible:outline-ring/50 focus-visible:outline-2 focus-visible:outline-offset-4 last:pb-0 data-last:pb-0 data-horizontal:flex-1 data-horizontal:ps-0 data-horizontal:pe-6 data-horizontal:pt-9 data-horizontal:pb-0 data-horizontal:last:pe-0"
          >
            @if ($index < items().length - 1) {
              <div
                data-slot="timeline-connector"
                [attr.data-complete]="entry.status === 'complete' ? '' : null"
                [attr.data-horizontal]="orientation() === 'horizontal' ? '' : null"
                class="bg-border absolute start-[calc(0.75rem-1px)] top-7 bottom-1 w-0.5 rounded-full data-complete:bg-primary data-horizontal:start-7 data-horizontal:end-1 data-horizontal:top-[calc(0.75rem-1px)] data-horizontal:bottom-auto data-horizontal:h-0.5 data-horizontal:w-auto"
              ></div>
            }
            <div
              data-slot="timeline-marker"
              [attr.data-complete]="entry.status === 'complete' ? '' : null"
              [attr.data-current]="entry.status === 'current' ? '' : null"
              class="bg-background border-border text-muted-foreground absolute start-0 top-0 z-10 flex size-6 items-center justify-center rounded-full border-2 data-complete:bg-primary data-complete:border-primary data-complete:text-primary-foreground data-current:border-primary data-current:text-primary data-current:ring-primary/15 data-current:ring-4"
            >
              @if (entry.status === 'complete') {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="size-3.5"><path d="M20 6 9 17l-5-5"/></svg>
              } @else {
                <span
                  [class]="
                    'size-2 rounded-full ' +
                    (entry.status === 'current' ? 'bg-primary' : 'bg-muted-foreground/50')
                  "
                ></span>
              }
            </div>
            <div
              data-slot="timeline-title"
              [attr.data-upcoming]="entry.status === 'upcoming' ? '' : null"
              class="text-foreground text-sm leading-6 font-medium data-upcoming:text-muted-foreground"
            >
              {{ entry.title }}
            </div>
            @if (entry.time) {
              <div data-slot="timeline-time" class="text-muted-foreground text-xs">
                {{ entry.time }}
              </div>
            }
            @if (entry.description) {
              <div data-slot="timeline-description" class="text-muted-foreground mt-1 text-sm">
                {{ entry.description }}
              </div>
            }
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
export class TimelineComponent {
  readonly items = input<TimelineEntry[]>([]);
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col data-horizontal:flex-row', this.class())
  );
}

@Directive({
  selector: 'ui-timeline-item, [uiTimelineItem]',
  standalone: true,
  host: {
    'data-slot': 'timeline-item',
    '[class]': 'computedClass()',
  },
})
export class TimelineItemDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/timeline-item relative flex flex-col gap-0.5 rounded-sm ps-9 pb-8 outline-none last:pb-0',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-timeline-marker',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'timeline-marker',
    '[attr.data-complete]': 'status() === "complete" ? "" : null',
    '[attr.data-current]': 'status() === "current" ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class TimelineMarkerComponent {
  readonly status = input<'complete' | 'current' | 'upcoming'>('upcoming');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "bg-background border-border text-muted-foreground absolute start-0 top-0 z-10 flex size-6 items-center justify-center rounded-full border-2 [&_svg:not([class*='size-'])]:size-3.5 empty:after:bg-muted-foreground/50 empty:after:size-2 empty:after:rounded-full empty:after:content-[''] data-complete:bg-primary data-complete:border-primary data-complete:text-primary-foreground data-complete:after:bg-primary-foreground data-current:border-primary data-current:text-primary data-current:ring-primary/15 data-current:ring-4 data-current:after:bg-primary",
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-timeline-connector, [uiTimelineConnector]',
  standalone: true,
  host: {
    'data-slot': 'timeline-connector',
    '[attr.data-complete]': 'complete() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class TimelineConnectorDirective {
  readonly complete = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'bg-border absolute start-[calc(0.75rem-1px)] top-7 bottom-1 w-0.5 rounded-full group-last/timeline-item:hidden data-complete:bg-primary',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-timeline-title, [uiTimelineTitle]',
  standalone: true,
  host: {
    'data-slot': 'timeline-title',
    '[class]': 'computedClass()',
  },
})
export class TimelineTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-foreground text-sm leading-6 font-medium', this.class())
  );
}

@Directive({
  selector: 'ui-timeline-time, [uiTimelineTime]',
  standalone: true,
  host: {
    'data-slot': 'timeline-time',
    '[class]': 'computedClass()',
  },
})
export class TimelineTimeDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-muted-foreground text-xs', this.class())
  );
}

@Directive({
  selector: 'ui-timeline-description, [uiTimelineDescription]',
  standalone: true,
  host: {
    'data-slot': 'timeline-description',
    '[class]': 'computedClass()',
  },
})
export class TimelineDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-muted-foreground mt-1 text-sm', this.class())
  );
}
