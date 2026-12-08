import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-repeater',
  standalone: true,
  template: `
    <div data-slot="repeater" [class]="computedClass()">
      @for (row of items(); track $index) {
        <div class="flex items-center gap-2">
          <input
            type="text"
            [value]="row"
            (input)="updateAt($index, $any($event.target).value)"
            [placeholder]="placeholder()"
            class="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
          />
          <button
            type="button"
            (click)="removeAt($index)"
            [disabled]="items().length <= minItems()"
            aria-label="Remove item"
            class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M5 12h14"/></svg>
          </button>
        </div>
      }
      <button
        type="button"
        (click)="add()"
        class="inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border border-dashed border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        <span>{{ addLabel() }}</span>
      </button>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class RepeaterComponent {
  readonly items = model<string[]>(['']);
  readonly minItems = input<number>(1);
  readonly placeholder = input<string>('Enter value...');
  readonly addLabel = input<string>('Add item');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-2', this.class())
  );

  add(): void {
    this.items.update((list) => [...list, '']);
  }

  removeAt(index: number): void {
    if (this.items().length <= this.minItems()) return;
    this.items.update((list) => list.filter((_, i) => i !== index));
  }

  updateAt(index: number, val: string): void {
    this.items.update((list) => list.map((item, i) => (i === index ? val : item)));
  }
}
