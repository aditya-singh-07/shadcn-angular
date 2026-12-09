import { Component, computed, input, model } from '@angular/core';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { cn } from '@/lib/utils';

export interface SortableFeatureItem {
  id: string;
  title: string;
  badge?: string;
}

@Component({
  selector: 'ui-sortable',
  standalone: true,
  imports: [DragDropModule],
  template: `
    <div
      data-slot="sortable"
      cdkDropList
      (cdkDropListDropped)="onDrop($event)"
      [class]="computedClass()"
    >
      @for (entry of normalizedItems(); track entry.id; let idx = $index) {
        <div
          cdkDrag
          class="flex cursor-grab items-center gap-3 rounded-lg border bg-card px-3 py-2.5 text-sm text-card-foreground shadow-2xs active:cursor-grabbing"
        >
          <span class="w-4 text-center text-xs font-medium text-muted-foreground tabular-nums">
            {{ idx + 1 }}
          </span>
          <span class="flex-1 font-medium">{{ entry.title }}</span>
          @if (entry.badge) {
            <span class="inline-flex h-5 items-center rounded-full bg-secondary px-2 text-xs font-medium text-secondary-foreground tabular-nums">
              {{ entry.badge }}
            </span>
          }
          <span class="text-muted-foreground select-none" aria-hidden="true">⋮⋮</span>
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class SortableComponent {
  readonly items = model<(string | SortableFeatureItem)[]>([]);
  readonly class = input<string>('');

  protected readonly normalizedItems = computed<SortableFeatureItem[]>(() =>
    this.items().map((item) =>
      typeof item === 'string' ? { id: item, title: item } : item
    )
  );

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-2', this.class())
  );

  onDrop(event: CdkDragDrop<(string | SortableFeatureItem)[]>): void {
    const list = [...this.items()];
    moveItemInArray(list, event.previousIndex, event.currentIndex);
    this.items.set(list);
  }
}
