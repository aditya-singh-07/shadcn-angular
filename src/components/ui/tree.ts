import { Component, computed, input, model, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

@Component({
  selector: 'ui-tree',
  standalone: true,
  template: `
    <div role="tree" data-slot="tree" [class]="computedClass()">
      @for (node of nodes(); track node.id) {
        <div role="treeitem" class="group/tree-item flex flex-col gap-px outline-none">
          <button
            type="button"
            (click)="toggleNode(node)"
            [attr.data-selected]="selectedId() === node.id ? '' : null"
            [style.padding-inline-start.rem]="level() * 1 + 0.5"
            class="text-foreground flex h-8 min-w-0 w-full cursor-pointer items-center gap-2 rounded-md pe-2 text-sm select-none transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 hover:bg-accent hover:text-accent-foreground data-[selected]:bg-accent data-[selected]:text-accent-foreground data-[selected]:font-medium"
          >
            @if (node.children?.length) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="-me-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150"
                [class.rotate-90]="isExpanded(node.id)"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            } @else {
              <span class="-me-1 size-4 shrink-0"></span>
            }
            <span class="truncate">{{ node.label }}</span>
          </button>
          @if (node.children?.length && isExpanded(node.id)) {
            <div role="group" data-slot="tree-group">
              <ui-tree
                [nodes]="node.children!"
                [level]="level() + 1"
                [(selectedId)]="selectedId"
                (nodeSelect)="nodeSelect.emit($event)"
              />
            </div>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block',
  },
})
export class TreeComponent {
  readonly nodes = input<TreeNode[]>([]);
  readonly level = input<number>(0);
  readonly selectedId = model<string>('');
  readonly class = input<string>('');
  readonly nodeSelect = output<TreeNode>();

  private readonly expanded = signal<Set<string>>(new Set());

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-px text-sm outline-none', this.class())
  );

  isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  toggleNode(node: TreeNode): void {
    this.selectedId.set(node.id);
    this.nodeSelect.emit(node);
    if (!node.children?.length) return;
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(node.id)) next.delete(node.id);
      else next.add(node.id);
      return next;
    });
  }
}
