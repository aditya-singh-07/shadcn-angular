import { Component, computed, input, model, signal } from '@angular/core';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  type CatalogItem,
  type ComponentCategory,
} from './catalog';
import { BadgeDirective, InputDirective } from '@/components/ui';

@Component({
  selector: 'app-showcase-sidebar',
  standalone: true,
  imports: [InputDirective, BadgeDirective],
  template: `
    <aside class="flex h-full w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div class="flex items-center justify-between border-b border-sidebar-border px-4 py-3">
        <div class="flex items-center gap-2">
          <span class="font-heading text-sm font-semibold tracking-tight">shadcn-angular</span>
          <span uiBadge variant="secondary" class="text-[10px]">{{ totalCount }}</span>
        </div>
      </div>

      <div class="border-b border-sidebar-border p-3">
        <input
          uiInput
          type="text"
          [value]="query()"
          (input)="query.set($any($event.target).value)"
          placeholder="Search components..."
          class="h-8 text-xs"
        />
      </div>

      <nav class="flex-1 overflow-y-auto p-2 space-y-4">
        <button
          type="button"
          (click)="selectedId.set('all')"
          [class]="
            'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ' +
            (selectedId() === 'all'
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground')
          "
        >
          <span>All Components</span>
          <span class="text-[11px] text-muted-foreground">{{ totalCount }}</span>
        </button>

        @for (group of filteredGroups(); track group.category) {
          <div class="space-y-1">
            <div class="flex items-center justify-between px-2.5 py-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              <span>{{ group.category }}</span>
              <span>{{ group.items.length }}</span>
            </div>
            @for (item of group.items; track item.id) {
              <button
                type="button"
                (click)="selectedId.set(item.id)"
                [class]="
                  'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ' +
                  (selectedId() === item.id
                    ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground')
                "
              >
                <span class="truncate">{{ item.label }}</span>
              </button>
            }
          </div>
        } @empty {
          <div class="px-3 py-6 text-center text-xs text-muted-foreground">
            No matching components.
          </div>
        }
      </nav>
    </aside>
  `,
})
export class ShowcaseSidebarComponent {
  readonly selectedId = model<string>('all');
  protected readonly query = signal('');
  protected readonly totalCount = COMPONENT_CATALOG.length;

  protected readonly filteredGroups = computed(() => {
    const q = this.query().toLowerCase().trim();
    const groups: { category: ComponentCategory; items: CatalogItem[] }[] = [];

    for (const category of COMPONENT_CATEGORIES) {
      const items = COMPONENT_CATALOG.filter(
        (c) =>
          c.category === category &&
          (!q ||
            c.label.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q) ||
            c.id.toLowerCase().includes(q))
      );
      if (items.length > 0) {
        groups.push({ category, items });
      }
    }
    return groups;
  });
}
