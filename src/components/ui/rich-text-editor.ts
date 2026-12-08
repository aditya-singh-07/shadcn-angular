import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-rich-text-editor',
  standalone: true,
  template: `
    <div data-slot="rich-text-editor" [class]="computedClass()">
      <div class="flex items-center gap-1 border-b bg-muted/40 p-1.5">
        <button
          type="button"
          (click)="exec('bold')"
          aria-label="Bold"
          class="inline-flex size-7 items-center justify-center rounded-md text-xs font-bold hover:bg-muted cursor-pointer"
        >
          B
        </button>
        <button
          type="button"
          (click)="exec('italic')"
          aria-label="Italic"
          class="inline-flex size-7 items-center justify-center rounded-md text-xs italic hover:bg-muted cursor-pointer"
        >
          I
        </button>
        <button
          type="button"
          (click)="exec('underline')"
          aria-label="Underline"
          class="inline-flex size-7 items-center justify-center rounded-md text-xs underline hover:bg-muted cursor-pointer"
        >
          U
        </button>
        <button
          type="button"
          (click)="exec('insertUnorderedList')"
          aria-label="Bullet list"
          class="inline-flex h-7 items-center justify-center rounded-md px-2 text-xs hover:bg-muted cursor-pointer"
        >
          • List
        </button>
      </div>
      <div
        contenteditable="true"
        role="textbox"
        aria-multiline="true"
        (input)="onInput($event)"
        class="min-h-24 p-3 text-sm outline-none [&_ul]:list-disc [&_ul]:pl-5"
        [textContent]="value()"
      ></div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class RichTextEditorComponent {
  readonly value = model<string>('Start typing rich text...');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border border-input bg-background', this.class())
  );

  exec(command: string): void {
    if (typeof document !== 'undefined') {
      document.execCommand(command, false);
    }
  }

  onInput(ev: Event): void {
    this.value.set((ev.target as HTMLElement).textContent ?? '');
  }
}
