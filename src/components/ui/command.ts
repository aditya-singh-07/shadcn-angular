import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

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
    <div data-slot="command" [class]="computedClass()">
      <div data-slot="command-input-wrapper" class="p-1 pb-0">
        <div class="flex h-8 items-center gap-2 rounded-lg border border-input/30 bg-input/30 px-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 shrink-0 opacity-50"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="text"
            [value]="query()"
            (input)="query.set($any($event.target).value); activeIndex.set(0)"
            (keydown)="onKeyDown($event)"
            [placeholder]="placeholder()"
            class="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>
      <div data-slot="command-list" class="max-h-72 overflow-x-hidden overflow-y-auto p-1 outline-none">
        @for (group of groupedItems(); track group.name) {
          @if (group.name) {
            <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              {{ group.name }}
            </div>
          }
          @for (item of group.items; track item.id) {
            <button
              type="button"
              (click)="select.emit(item)"
              [class]="
                'flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm outline-none transition-colors ' +
                (flatFiltered()[activeIndex()].id === item.id
                  ? 'bg-accent text-accent-foreground'
                  : 'hover:bg-accent hover:text-accent-foreground')
              "
            >
              <span>{{ item.label }}</span>
              @if (item.shortcut) {
                <kbd class="ml-auto text-xs tracking-widest text-muted-foreground">
                  {{ item.shortcut }}
                </kbd>
              }
            </button>
          }
        } @empty {
          <div class="py-6 text-center text-sm text-muted-foreground">
            No results found.
          </div>
        }
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class CommandComponent {
  readonly items = input<CommandItem[]>([]);
  readonly placeholder = input<string>('Type a command or search...');
  readonly class = input<string>('');
  readonly select = output<CommandItem>();

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  protected readonly flatFiltered = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.items();
    return this.items().filter((i) => i.label.toLowerCase().includes(q));
  });

  protected readonly groupedItems = computed(() => {
    const list = this.flatFiltered();
    const map = new Map<string, CommandItem[]>();
    for (const item of list) {
      const g = item.group ?? '';
      const arr = map.get(g) ?? [];
      arr.push(item);
      map.set(g, arr);
    }
    return Array.from(map.entries()).map(([name, items]) => ({ name, items }));
  });

  protected readonly computedClass = computed(() =>
    cn(
      'flex size-full flex-col overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground shadow-sm',
      this.class()
    )
  );

  onKeyDown(ev: KeyboardEvent): void {
    const list = this.flatFiltered();
    if (!list.length) return;
    if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      this.activeIndex.update((i) => (i + 1) % list.length);
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      this.activeIndex.update((i) => (i - 1 + list.length) % list.length);
    } else if (ev.key === 'Enter') {
      ev.preventDefault();
      const current = list[this.activeIndex()];
      if (current) this.select.emit(current);
    }
  }
}

/* ---- Composable command family (mirrors source) ---- */

import { Directive } from '@angular/core';

@Directive({
  selector: 'ui-command-input, [uiCommandInput], input[uiCommandInput]',
  standalone: true,
  host: {
    'data-slot': 'command-input',
    '[class]': 'computedClass()',
  },
})
export class CommandInputDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('w-full bg-transparent text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-muted-foreground', this.class()),
  );
}

@Directive({
  selector: 'ui-command-list, [uiCommandList]',
  standalone: true,
  host: {
    'data-slot': 'command-list',
    '[class]': 'computedClass()',
  },
})
export class CommandListDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none', this.class()),
  );
}

@Directive({ selector: 'ui-command-empty, [uiCommandEmpty]', standalone: true, host: { 'data-slot': 'command-empty', class: 'block py-6 text-center text-sm text-muted-foreground' } })
export class CommandEmptyDirective {}

@Directive({ selector: 'ui-command-group, [uiCommandGroup]', standalone: true, host: { 'data-slot': 'command-group', class: 'block overflow-hidden p-1 text-foreground' } })
export class CommandGroupDirective {}

@Directive({ selector: 'ui-command-group-label, [uiCommandGroupLabel]', standalone: true, host: { 'data-slot': 'command-group-label', class: 'block px-2 py-1.5 text-xs font-medium text-muted-foreground' } })
export class CommandGroupLabelDirective {}

@Directive({ selector: 'ui-command-separator, [uiCommandSeparator]', standalone: true, host: { 'data-slot': 'command-separator', role: 'separator', class: 'block -mx-1 my-1 h-px bg-border' } })
export class CommandSeparatorDirective {}

@Directive({
  selector: 'ui-command-item, button[uiCommandItem], [uiCommandItem]',
  standalone: true,
  host: {
    'data-slot': 'command-item',
    role: 'option',
    '[class]': 'computedClass()',
  },
})
export class CommandItemDirective {
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "group/command-item relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:bg-muted data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

@Directive({
  selector: 'ui-command-shortcut, [uiCommandShortcut]',
  standalone: true,
  host: { 'data-slot': 'command-shortcut', '[class]': 'computedClass()' },
})
export class CommandShortcutDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground', this.class()),
  );
}
