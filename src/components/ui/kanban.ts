import { Component, Directive, computed, input, model, output, signal } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import { cn } from '@/lib/utils';

export interface KanbanCard {
  id: string;
  title: string;
  column: string;
  description?: string;
  tag?: string;
  assignee?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color?: string;
}

@Directive({
  selector: 'ui-kanban-board, [uiKanbanBoard]',
  standalone: true,
  host: {
    'data-slot': 'kanban-board',
    '[class]': 'computedClass()',
  },
})
export class KanbanBoardDirective {
  readonly active = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex size-full min-h-40 flex-col divide-y overflow-hidden rounded-md border bg-secondary text-xs shadow-sm ring-2 transition-all',
      this.active() ? 'ring-primary' : 'ring-transparent',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-kanban-header, [uiKanbanHeader]',
  standalone: true,
  host: {
    'data-slot': 'kanban-header',
    '[class]': 'computedClass()',
  },
})
export class KanbanHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('m-0 p-2 font-semibold text-sm', this.class())
  );
}

@Directive({
  selector: 'ui-kanban-cards, [uiKanbanCards]',
  standalone: true,
  host: {
    'data-slot': 'kanban-cards',
    '[class]': 'computedClass()',
  },
})
export class KanbanCardsDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-grow flex-col gap-2 overflow-y-auto p-2', this.class())
  );
}

@Directive({
  selector: 'ui-kanban-card, [uiKanbanCard]',
  standalone: true,
  host: {
    'data-slot': 'kanban-card',
    '[class]': 'computedClass()',
  },
})
export class KanbanCardDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex flex-col gap-4 cursor-grab rounded-md bg-card p-3 text-card-foreground shadow-sm border',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-kanban',
  standalone: true,
  imports: [DragDropModule],
  template: `
    <div
      data-slot="kanban"
      cdkDropListGroup
      [class]="computedClass()"
    >
      @for (col of columns(); track col.id; let colIdx = $index) {
        <div
          data-slot="kanban-board"
          [class]="'flex size-full min-h-40 flex-1 flex-col divide-y overflow-hidden rounded-md border bg-secondary text-xs shadow-sm ring-2 transition-all ' + (activeColumn() === col.id ? 'ring-primary' : 'ring-transparent')"
        >
          <div
            data-slot="kanban-header"
            class="m-0 flex items-center justify-between gap-2 p-2 font-semibold text-sm"
          >
            <div class="flex items-center gap-2 min-w-0">
              @if (col.color) {
                <span class="size-2 shrink-0 rounded-full" [style.background-color]="col.color"></span>
              }
              <span class="truncate">{{ col.title }}</span>
              <span class="text-muted-foreground tabular-nums">{{ cardsIn(col.id).length }}</span>
            </div>
          </div>

          <div
            data-slot="kanban-cards"
            cdkDropList
            [cdkDropListData]="col.id"
            (cdkDropListEntered)="activeColumn.set(col.id)"
            (cdkDropListDropped)="onDrop($event)"
            class="flex min-h-32 flex-1 flex-col gap-2 overflow-y-auto p-2"
          >
            @for (card of cardsIn(col.id); track card.id) {
              <div
                data-slot="kanban-card"
                cdkDrag
                [cdkDragData]="card"
                (cdkDragStarted)="activeColumn.set(col.id)"
                (cdkDragEnded)="activeColumn.set(null)"
                class="group cursor-grab rounded-xl bg-card p-3 text-card-foreground shadow-none ring-1 ring-foreground/10 transition-shadow hover:shadow-sm active:cursor-grabbing"
              >
                <div class="flex items-start justify-between gap-2">
                  <p class="m-0 text-sm font-medium leading-snug">{{ card.title }}</p>
                  <div class="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                    @if (colIdx > 0) {
                      <button
                        type="button"
                        (click)="move(card.id, columns()[colIdx - 1].id)"
                        aria-label="Move left"
                        class="rounded px-1 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                      >←</button>
                    }
                    @if (colIdx < columns().length - 1) {
                      <button
                        type="button"
                        (click)="move(card.id, columns()[colIdx + 1].id)"
                        aria-label="Move right"
                        class="rounded px-1 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                      >→</button>
                    }
                  </div>
                </div>
                @if (card.description) {
                  <p class="mt-1 text-xs text-muted-foreground line-clamp-2">{{ card.description }}</p>
                }
                @if (card.tag || card.assignee) {
                  <div class="mt-2.5 flex items-center justify-between gap-2">
                    @if (card.tag) {
                      <span class="inline-flex items-center rounded-md bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                        {{ card.tag }}
                      </span>
                    } @else {
                      <span></span>
                    }
                    @if (card.assignee) {
                      <span class="inline-flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                        {{ card.assignee }}
                      </span>
                    }
                  </div>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class KanbanComponent {
  readonly columns = input<KanbanColumn[]>([]);
  readonly cards = model<KanbanCard[]>([]);
  readonly class = input<string>('');
  readonly cardMoved = output<{ card: KanbanCard; toColumn: string }>();
  protected readonly activeColumn = signal<string | null>(null);

  protected readonly computedClass = computed(() =>
    cn('grid w-full auto-cols-fr grid-flow-col gap-3 overflow-x-auto pb-1', this.class())
  );

  cardsIn(colId: string): KanbanCard[] {
    return this.cards().filter((c) => c.column === colId);
  }

  onDrop(event: CdkDragDrop<string>): void {
    this.activeColumn.set(null);
    const targetCol = event.container.data;
    const prevCol = event.previousContainer.data;
    const dragged = event.item.data as KanbanCard;

    if (prevCol === targetCol) {
      const colCards = this.cardsIn(targetCol);
      moveItemInArray(colCards, event.previousIndex, event.currentIndex);
      const others = this.cards().filter((c) => c.column !== targetCol);
      this.cards.set([...others, ...colCards]);
    } else {
      const prevCards = this.cardsIn(prevCol);
      const nextCards = this.cardsIn(targetCol);
      transferArrayItem(prevCards, nextCards, event.previousIndex, event.currentIndex);
      const updated = nextCards.map((c) =>
        c.id === dragged.id ? { ...c, column: targetCol } : c
      );
      const others = this.cards().filter(
        (c) => c.column !== prevCol && c.column !== targetCol
      );
      this.cards.set([...others, ...prevCards, ...updated]);
      this.cardMoved.emit({ card: { ...dragged, column: targetCol }, toColumn: targetCol });
    }
  }

  move(cardId: string, targetCol: string): void {
    const target = this.cards().find((c) => c.id === cardId);
    this.cards.update((list) =>
      list.map((c) => (c.id === cardId ? { ...c, column: targetCol } : c))
    );
    if (target) {
      this.cardMoved.emit({ card: { ...target, column: targetCol }, toColumn: targetCol });
    }
  }
}
