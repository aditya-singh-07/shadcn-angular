import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-sortable',
  standalone: true,
  template: `
    <div data-slot="sortable" [class]="computedClass()">
      @for (item of items(); track item; let idx = $index) {
        <div
          class="flex items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2 text-sm text-card-foreground shadow-2xs"
        >
          <span class="flex items-center gap-2">
            <span class="text-muted-foreground select-none">⋮⋮</span>
            <span>{{ item }}</span>
          </span>
          <div class="flex items-center gap-1">
            <button
              type="button"
              (click)="move(idx, -1)"
              [disabled]="idx === 0"
              aria-label="Move up"
              class="rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
            >↑</button>
            <button
              type="button"
              (click)="move(idx, 1)"
              [disabled]="idx === items().length - 1"
              aria-label="Move down"
              class="rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
            >↓</button>
          </div>
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class SortableComponent {
  readonly items = model<string[]>([]);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-2', this.class())
  );

  move(idx: number, delta: number): void {
    const target = idx + delta;
    const list = [...this.items()];
    if (target < 0 || target >= list.length) return;
    [list[idx], list[target]] = [list[target], list[idx]];
    this.items.set(list);
  }
}
