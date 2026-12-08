import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '@lib/utils';

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
}

@Component({
  selector: 'ui-command',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      <div class="flex items-center border-b border-border px-3">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 size-4 shrink-0 text-muted-foreground"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="text"
          [value]="query()"
          (input)="onSearch($event)"
          [placeholder]="placeholder()"
          class="flex h-10 w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div class="max-h-64 overflow-y-auto p-1">
        @if (filteredItems().length === 0) {
          <div class="py-6 text-center text-sm text-muted-foreground">No results found.</div>
        } @else {
          @for (item of filteredItems(); track item.id) {
            <button
              type="button"
              (click)="itemSelect.emit(item)"
              class="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer"
            >
              <span>{{ item.label }}</span>
              @if (item.shortcut) {
                <kbd class="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {{ item.shortcut }}
                </kbd>
              }
            </button>
          }
        }
      </div>
    </div>
  `,
})
export class UiCommand {
  readonly items = input<CommandItem[]>([]);
  readonly placeholder = input<string>('Type a command or search...');
  readonly class = input<string>('');
  readonly itemSelect = output<CommandItem>();

  protected readonly query = signal('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-sm',
      this.class(),
    ),
  );

  protected readonly filteredItems = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.items();
    return this.items().filter((i) => i.label.toLowerCase().includes(q));
  });

  onSearch(e: Event) {
    this.query.set((e.target as HTMLInputElement).value);
  }
}
