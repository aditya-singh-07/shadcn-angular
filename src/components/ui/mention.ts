import { Component, computed, input, model, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-mention',
  standalone: true,
  template: `
    <div data-slot="mention" class="relative w-full">
      <textarea
        rows="2"
        [value]="value()"
        [placeholder]="placeholder()"
        (input)="onInput($event)"
        [class]="computedClass()"
      ></textarea>
      @if (showList() && filtered().length) {
        <div class="absolute left-0 top-full z-50 mt-1 w-56 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md">
          @for (item of filtered(); track item) {
            <button
              type="button"
              (click)="insertMention(item)"
              class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent hover:text-accent-foreground"
            >
              <span class="text-muted-foreground">&#64;</span>
              <span>{{ item }}</span>
            </button>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MentionComponent {
  readonly candidates = input<string[]>(['aditya', 'maya', 'noah', 'ella']);
  readonly value = model<string>('');
  readonly placeholder = input<string>('Type @ to mention someone...');
  readonly class = input<string>('');

  protected readonly showList = signal(false);
  protected readonly query = signal('');

  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return this.candidates().filter((c) => c.toLowerCase().includes(q));
  });

  protected readonly computedClass = computed(() =>
    cn(
      'flex min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30',
      this.class()
    )
  );

  onInput(ev: Event): void {
    const text = (ev.target as HTMLTextAreaElement).value;
    this.value.set(text);
    const match = text.match(/@(\w*)$/);
    if (match) {
      this.query.set(match[1]);
      this.showList.set(true);
    } else {
      this.showList.set(false);
    }
  }

  insertMention(name: string): void {
    this.value.update((t) => t.replace(/@(\w*)$/, `@${name} `));
    this.showList.set(false);
  }
}
