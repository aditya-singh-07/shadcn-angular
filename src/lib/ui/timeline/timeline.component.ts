import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

export interface TimelineEntry {
  title: string;
  time?: string;
  description?: string;
  status?: 'default' | 'success' | 'warning' | 'destructive';
}

@Component({
  selector: 'ui-timeline',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      @for (item of items(); track $index; let last = $last) {
        <div class="relative flex gap-4 pb-6 last:pb-0">
          @if (!last) {
            <div class="absolute top-3 left-[7px] bottom-0 w-px bg-border"></div>
          }
          <span
            class="relative z-10 mt-1 flex size-3.5 shrink-0 rounded-full border-2 border-background ring-1 ring-border"
            [class.bg-primary]="!item.status || item.status === 'default'"
            [class.bg-success]="item.status === 'success'"
            [class.bg-warning]="item.status === 'warning'"
            [class.bg-destructive]="item.status === 'destructive'"
          ></span>
          <div class="grid flex-1 gap-1">
            <div class="flex items-center justify-between gap-2">
              <div class="text-sm font-medium leading-none">{{ item.title }}</div>
              @if (item.time) {
                <time class="text-xs text-muted-foreground">{{ item.time }}</time>
              }
            </div>
            @if (item.description) {
              <p class="text-sm text-muted-foreground">{{ item.description }}</p>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class UiTimeline {
  readonly items = input<TimelineEntry[]>([]);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex flex-col', this.class()));
}
