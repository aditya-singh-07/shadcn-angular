import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface DataGridColumn<T = Record<string, unknown>> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
}

@Component({
  selector: 'ui-data-grid',
  standalone: true,
  template: `
    <div data-slot="data-grid" [class]="computedClass()">
      <div class="flex items-center justify-between gap-3 border-b px-4 py-3">
        <input
          type="text"
          [value]="search()"
          (input)="search.set($any($event.target).value); page.set(0)"
          placeholder="Filter rows..."
          class="h-8 w-64 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <span class="text-xs text-muted-foreground">
          {{ sortedData().length }} row(s)
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b bg-muted/40">
            <tr>
              @if (selectable()) {
                <th class="h-10 w-10 px-3">
                  <input type="checkbox" (change)="toggleAll($any($event.target).checked)" [checked]="allSelected()" aria-label="Select all" class="size-3.5 cursor-pointer" />
                </th>
              }
              @for (col of columns(); track col.key) {
                <th class="h-10 px-4 text-left font-medium text-foreground">
                  @if (col.sortable !== false) {
                    <button
                      type="button"
                      (click)="toggleSort(col.key)"
                      class="inline-flex items-center gap-1 hover:text-primary cursor-pointer"
                    >
                      <span>{{ col.header }}</span>
                      @if (sortKey() === col.key) {
                        <span class="text-xs">{{ sortDir() === 'asc' ? '↑' : '↓' }}</span>
                      }
                    </button>
                  } @else {
                    {{ col.header }}
                  }
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of pagedData(); track $index) {
              <tr class="border-b last:border-0 hover:bg-muted/40 transition-colors">
                @if (selectable()) {
                  <td class="w-10 px-3">
                    <input type="checkbox" (change)="toggleRow($index)" [checked]="isSelected(pagedIndex($index))" aria-label="Select row" class="size-3.5 cursor-pointer" />
                  </td>
                }
                @for (col of columns(); track col.key) {
                  <td class="px-4 py-2.5">{{ row[col.key] }}</td>
                }
              </tr>
            } @empty {
              <tr>
                <td [attr.colspan]="columns().length + (selectable() ? 1 : 0)" class="py-8 text-center text-muted-foreground">
                  No matching records.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (totalPages() > 1) {
        <div class="flex items-center justify-between border-t px-4 py-2.5 text-xs text-muted-foreground">
          <span>Page {{ page() + 1 }} of {{ totalPages() }}</span>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              (click)="page.set(page() - 1)"
              [disabled]="page() === 0"
              class="rounded-md border px-2.5 py-1 hover:bg-muted disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              (click)="page.set(page() + 1)"
              [disabled]="page() >= totalPages() - 1"
              class="rounded-md border px-2.5 py-1 hover:bg-muted disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class DataGridComponent<T extends Record<string, unknown> = Record<string, unknown>> {
  readonly data = input<T[]>([]);
  readonly columns = input<DataGridColumn<T>[]>([]);
  readonly pageSize = input<number>(5);
  readonly selectable = input<boolean>(false);
  readonly class = input<string>('');

  readonly selectionChange = output<T[]>();
  protected readonly selectedRows = signal<Set<number>>(new Set());

  protected readonly search = signal('');
  protected readonly sortKey = signal<string | null>(null);
  protected readonly sortDir = signal<'asc' | 'desc'>('asc');
  protected readonly page = signal(0);

  protected readonly filteredData = computed(() => {
    const q = this.search().toLowerCase().trim();
    if (!q) return this.data();
    return this.data().filter((row) =>
      Object.values(row).some((v) => String(v ?? '').toLowerCase().includes(q))
    );
  });

  protected readonly sortedData = computed(() => {
    const key = this.sortKey();
    const list = [...this.filteredData()];
    if (!key) return list;
    const dir = this.sortDir() === 'asc' ? 1 : -1;
    return list.sort((a, b) =>
      String(a[key] ?? '').localeCompare(String(b[key] ?? ''), undefined, { numeric: true }) * dir
    );
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.sortedData().length / this.pageSize()))
  );

  protected readonly pagedData = computed(() => {
    const start = this.page() * this.pageSize();
    return this.sortedData().slice(start, start + this.pageSize());
  });

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border bg-card text-card-foreground', this.class())
  );

  protected pagedIndex(localIndex: number): number {
    return this.page() * this.pageSize() + localIndex;
  }

  protected isSelected(index: number): boolean {
    return this.selectedRows().has(index);
  }

  protected readonly allSelected = computed(() => {
    const paged = this.pagedData();
    return paged.length > 0 && paged.every((_, i) => this.selectedRows().has(this.pagedIndex(i)));
  });

  protected toggleRow(localIndex: number): void {
    const idx = this.pagedIndex(localIndex);
    this.selectedRows.update((set) => {
      const next = new Set(set);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
    this.emitSelection();
  }

  protected toggleAll(checked: boolean): void {
    this.selectedRows.update((set) => {
      const next = new Set(set);
      this.pagedData().forEach((_, i) => {
        const idx = this.pagedIndex(i);
        if (checked) next.add(idx);
        else next.delete(idx);
      });
      return next;
    });
    this.emitSelection();
  }

  private emitSelection(): void {
    const all = this.sortedData();
    this.selectionChange.emit([...this.selectedRows()].map((i) => all[i]).filter(Boolean));
  }

  toggleSort(key: string): void {
    if (this.sortKey() === key) {
      this.sortDir.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortKey.set(key);
      this.sortDir.set('asc');
    }
  }
}
