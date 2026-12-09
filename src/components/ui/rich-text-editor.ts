import { Component, ElementRef, ViewChild, afterNextRender, computed, input, model, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-rich-text-editor',
  standalone: true,
  template: `
    <div data-slot="rich-text-editor" [class]="computedClass()">
      <div
        role="toolbar"
        aria-label="Formatting"
        class="flex flex-wrap items-center gap-0.5 border-b bg-muted/30 p-1.5"
      >
        <button type="button" (click)="exec('undo')" aria-label="Undo" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>
        </button>
        <button type="button" (click)="exec('redo')" aria-label="Redo" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/></svg>
        </button>
        <span class="mx-1 h-4 w-px bg-border"></span>
        <button type="button" (click)="exec('bold')" aria-label="Bold" [class]="btnClass(activeFormats().has('bold'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/></svg>
        </button>
        <button type="button" (click)="exec('italic')" aria-label="Italic" [class]="btnClass(activeFormats().has('italic'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/></svg>
        </button>
        <button type="button" (click)="exec('underline')" aria-label="Underline" [class]="btnClass(activeFormats().has('underline'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/></svg>
        </button>
        <button type="button" (click)="exec('strikeThrough')" aria-label="Strikethrough" [class]="btnClass(activeFormats().has('strikeThrough'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" x2="20" y1="12" y2="12"/></svg>
        </button>
        <span class="mx-1 h-4 w-px bg-border"></span>
        <button type="button" (click)="exec('insertUnorderedList')" aria-label="Bullet list" [class]="btnClass(activeFormats().has('insertUnorderedList'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>
        </button>
        <button type="button" (click)="exec('insertOrderedList')" aria-label="Numbered list" [class]="btnClass(activeFormats().has('insertOrderedList'))">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>
        </button>
        <button type="button" (click)="exec('formatBlock', 'blockquote')" aria-label="Quote" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/></svg>
        </button>
        <span class="mx-1 h-4 w-px bg-border"></span>
        <button type="button" (click)="exec('justifyLeft')" aria-label="Align left" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="21" x2="3" y1="6" y2="6"/><line x1="15" x2="3" y1="12" y2="12"/><line x1="17" x2="3" y1="18" y2="18"/></svg>
        </button>
        <button type="button" (click)="exec('justifyCenter')" aria-label="Align center" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="21" x2="3" y1="6" y2="6"/><line x1="17" x2="7" y1="12" y2="12"/><line x1="19" x2="5" y1="18" y2="18"/></svg>
        </button>
        <button type="button" (click)="exec('justifyRight')" aria-label="Align right" [class]="btnClass(false)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><line x1="21" x2="3" y1="6" y2="6"/><line x1="21" x2="9" y1="12" y2="12"/><line x1="21" x2="7" y1="18" y2="18"/></svg>
        </button>
      </div>
      <div
        #editorEl
        contenteditable="true"
        role="textbox"
        aria-multiline="true"
        (input)="onInput($event)"
        (keyup)="syncFormats()"
        (mouseup)="syncFormats()"
        class="min-h-40 p-4 text-sm leading-relaxed outline-none [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mb-2 [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-muted-foreground [&_a]:underline [&_a]:text-primary [&_mark]:rounded [&_mark]:bg-yellow-200/70 [&_mark]:px-1 dark:[&_mark]:bg-yellow-500/30"
      ></div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class RichTextEditorComponent {
  @ViewChild('editorEl', { static: true }) editorEl!: ElementRef<HTMLElement>;

  readonly value = model<string>(
    '<h2>Spring launch checklist</h2><p>Everything the team needs before the <strong>April 14</strong> release. Use the toolbar to <em>restyle</em>, <u>underline</u>, or <mark>highlight</mark> any part of this note.</p><ul><li>Freeze the pricing page copy</li><li>Record the walkthrough video</li></ul><blockquote><p>Ship small, ship often, and write down what changed.</p></blockquote>'
  );
  readonly variant = input<'default' | 'subtle' | 'compact'>('default');
  readonly class = input<string>('');

  protected readonly activeFormats = signal<Set<string>>(new Set());

  protected readonly computedClass = computed(() =>
    cn(
      'overflow-hidden rounded-xl border border-input bg-card text-card-foreground',
      this.class()
    )
  );

  constructor() {
    afterNextRender(() => {
      if (this.editorEl) {
        this.editorEl.nativeElement.innerHTML = this.value();
      }
    });
  }

  protected btnClass(active: boolean): string {
    return cn(
      'inline-flex size-7 items-center justify-center rounded-md text-xs transition-colors hover:bg-muted hover:text-foreground cursor-pointer',
      active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
    );
  }

  exec(command: string, arg?: string): void {
    if (typeof document !== 'undefined') {
      this.editorEl?.nativeElement.focus();
      document.execCommand(command, false, arg);
      this.syncFormats();
      if (this.editorEl) {
        this.value.set(this.editorEl.nativeElement.innerHTML);
      }
    }
  }

  syncFormats(): void {
    if (typeof document === 'undefined') return;
    const next = new Set<string>();
    for (const cmd of ['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList']) {
      try {
        if (document.queryCommandState(cmd)) next.add(cmd);
      } catch {
        // ignore unsupported command in test env
      }
    }
    this.activeFormats.set(next);
  }

  onInput(ev: Event): void {
    this.value.set((ev.target as HTMLElement).innerHTML ?? '');
  }
}
