import { Component, computed, input, model, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface MentionOption {
  value: string;
  label: string;
  email?: string;
  avatar?: string;
}

@Component({
  selector: 'ui-mention',
  standalone: true,
  template: `
    <div data-slot="mention" class="relative w-full">
      <textarea
        rows="3"
        [id]="inputId()"
        [value]="value()"
        [placeholder]="placeholder()"
        (input)="onInput($event)"
        (keydown)="onKeyDown($event)"
        [class]="computedClass()"
      ></textarea>
      @if (showList() && filtered().length) {
        <div
          role="listbox"
          data-slot="mention-content"
          class="absolute left-0 top-full z-50 mt-1 w-64 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100"
        >
          @for (item of filtered(); track item.value; let i = $index) {
            <button
              type="button"
              role="option"
              (click)="insertMention(item)"
              [class]="
                'flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-hidden select-none ' +
                (activeIdx() === i ? 'bg-accent text-accent-foreground' : 'hover:bg-accent hover:text-accent-foreground')
              "
            >
              @if (item.avatar) {
                <img [src]="item.avatar" alt="" class="size-6 shrink-0 rounded-full object-cover bg-muted" />
              } @else {
                <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                  {{ item.label[0] }}
                </span>
              }
              <div class="flex min-w-0 flex-col">
                <span class="truncate">{{ item.label }}</span>
                @if (item.email) {
                  <span class="truncate text-xs text-muted-foreground">{{ item.email }}</span>
                }
              </div>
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
  readonly inputId = input<string | undefined>(undefined);
  readonly candidates = input<(string | MentionOption)[]>([
    { value: 'olivia', label: 'Olivia Martin', email: 'olivia@acme.com', avatar: 'https://i.pravatar.cc/80?img=47' },
    { value: 'james', label: 'James Carter', email: 'james@acme.com', avatar: 'https://i.pravatar.cc/80?img=12' },
    { value: 'sofia', label: 'Sofia Davis', email: 'sofia@acme.com', avatar: 'https://i.pravatar.cc/80?img=44' },
    { value: 'liam', label: 'Liam Johnson', email: 'liam@acme.com', avatar: 'https://i.pravatar.cc/80?img=15' },
    { value: 'emma', label: 'Emma Wilson', email: 'emma@acme.com', avatar: 'https://i.pravatar.cc/80?img=32' },
    { value: 'noah', label: 'Noah Brown', email: 'noah@acme.com', avatar: 'https://i.pravatar.cc/80?img=53' },
  ]);
  readonly value = model<string>('');
  readonly placeholder = input<string>('Type @ to mention someone');
  readonly class = input<string>('');

  protected readonly showList = signal(false);
  protected readonly query = signal('');
  protected readonly activeIdx = signal(0);

  private readonly normalizedCandidates = computed<MentionOption[]>(() =>
    this.candidates().map((c) => (typeof c === 'string' ? { value: c, label: c } : c))
  );

  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return this.normalizedCandidates().filter(
      (c) => c.label.toLowerCase().includes(q) || c.value.toLowerCase().includes(q)
    );
  });

  protected readonly computedClass = computed(() =>
    cn(
      'flex min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base md:text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30',
      this.class()
    )
  );

  onInput(ev: Event): void {
    const text = (ev.target as HTMLTextAreaElement).value;
    this.value.set(text);
    const match = text.match(/@(\w*)$/);
    if (match) {
      this.query.set(match[1]);
      this.activeIdx.set(0);
      this.showList.set(true);
    } else {
      this.showList.set(false);
    }
  }

  onKeyDown(ev: KeyboardEvent): void {
    if (!this.showList() || !this.filtered().length) return;
    if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      this.activeIdx.update((i) => (i + 1) % this.filtered().length);
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      this.activeIdx.update((i) => (i - 1 + this.filtered().length) % this.filtered().length);
    } else if (ev.key === 'Enter') {
      ev.preventDefault();
      const item = this.filtered()[this.activeIdx()];
      if (item) this.insertMention(item);
    } else if (ev.key === 'Escape') {
      this.showList.set(false);
    }
  }

  insertMention(item: MentionOption): void {
    this.value.update((t) => t.replace(/@(\w*)$/, `@${item.value} `));
    this.showList.set(false);
  }
}
