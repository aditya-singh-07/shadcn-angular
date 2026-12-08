import { Component, computed, input, model, signal } from '@angular/core';
import { cn } from '@lib/utils';

export interface DataGridColumn<T = Record<string, unknown>> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
}

@Component({
  selector: 'ui-data-grid',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      @if (searchable()) {
        <div class="flex items-center justify-between gap-2 border-b px-3 py-2">
          <input
            type="text"
            [placeholder]="searchPlaceholder()"
            [value]="searchQuery()"
            (input)="onSearch($event)"
            class="h-8 w-full max-w-xs rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <div class="text-xs text-muted-foreground">
            {{ sortedRows().length }} rows
          </div>
        </div>
      }
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b bg-muted/40">
            <tr>
              @for (col of columns(); track col.key) {
                <th class="h-9 px-3 text-left font-medium text-muted-foreground">
                  @if (col.sortable !== false) {
                    <button
                      type="button"
                      (click)="toggleSort(col.key)"
                      class="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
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
            @for (row of pagedRows(); track $index) {
              <tr class="border-b last:border-0 transition-colors hover:bg-muted/40">
                @for (col of columns(); track col.key) {
                  <td class="px-3 py-2.5">{{ row[col.key] }}</td>
                }
              </tr>
            } @empty {
              <tr>
                <td [attr.colspan]="columns().length" class="py-8 text-center text-muted-foreground">
                  No matching records.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      @if (totalPages() > 1) {
        <div class="flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground">
          <span>Page {{ page() }} of {{ totalPages() }}</span>
          <div class="flex gap-1.5">
            <button
              type="button"
              [disabled]="page() <= 1"
              (click)="page.set(page() - 1)"
              class="rounded-md border px-2 py-1 hover:bg-muted disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              [disabled]="page() >= totalPages()"
              (click)="page.set(page() + 1)"
              class="rounded-md border px-2 py-1 hover:bg-muted disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class UiDataGrid<T extends Record<string, unknown> = Record<string, unknown>> {
  readonly columns = input<DataGridColumn<T>[]>([]);
  readonly data = input<T[]>([]);
  readonly pageSize = input<number>(5);
  readonly searchable = input<boolean>(true);
  readonly searchPlaceholder = input<string>('Filter rows...');
  readonly class = input<string>('');

  readonly searchQuery = signal('');
  readonly sortKey = signal<string>('');
  readonly sortDir = signal<'asc' | 'desc'>('asc');
  readonly page = model<number>(1);

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border bg-card text-card-foreground', this.class()),
  );

  protected readonly filteredRows = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return this.data();
    return this.data().filter((row) =>
      this.columns().some((c) => String(row[c.key] ?? '').toLowerCase().includes(q)),
    );
  });

  protected readonly sortedRows = computed(() => {
    const key = this.sortKey();
    const rows = [...this.filteredRows()];
    if (!key) return rows;
    const dir = this.sortDir() === 'asc' ? 1 : -1;
    return rows.sort((a, b) => String(a[key] ?? '').localeCompare(String(b[key] ?? '')) * dir);
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.sortedRows().length / this.pageSize())),
  );

  protected readonly pagedRows = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.sortedRows().slice(start, start + this.pageSize());
  });

  onSearch(e: Event) {
    this.searchQuery.set((e.target as HTMLInputElement).value);
    this.page.set(1);
  }

  toggleSort(key: string) {
    if (this.sortKey() === key) {
      this.sortDir.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortKey.set(key);
      this.sortDir.set('asc');
    }
  }
}
