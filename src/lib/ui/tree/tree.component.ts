import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@lib/utils';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

@Component({
  selector: 'ui-tree',
  standalone: true,
  template: `
    <ul [class]="computedClass()" role="tree">
      @for (node of nodes(); track node.id) {
        <li role="treeitem">
          <button
            type="button"
            (click)="toggle(node)"
            class="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-sm hover:bg-muted cursor-pointer"
          >
            @if (node.children?.length) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-3.5 text-muted-foreground transition-transform"
                [class.rotate-90]="isExpanded(node.id)"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            } @else {
              <span class="w-3.5"></span>
            }
            <span>{{ node.label }}</span>
          </button>
          @if (node.children?.length && isExpanded(node.id)) {
            <div class="pl-4">
              <ui-tree [nodes]="node.children!" />
            </div>
          }
        </li>
      }
    </ul>
  `,
})
export class UiTree {
  readonly nodes = input<TreeNode[]>([]);
  readonly class = input<string>('');
  private readonly expanded = signal<Set<string>>(new Set());

  protected readonly computedClass = computed(() => cn('flex flex-col gap-0.5', this.class()));

  isExpanded(id: string) {
    return this.expanded().has(id);
  }

  toggle(node: TreeNode) {
    if (!node.children?.length) return;
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(node.id)) next.delete(node.id);
      else next.add(node.id);
      return next;
    });
  }
}
