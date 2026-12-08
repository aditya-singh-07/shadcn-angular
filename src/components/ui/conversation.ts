import { Component, ElementRef, ViewChild, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-conversation',
  standalone: true,
  template: `
    <div data-slot="conversation" [class]="computedClass()">
      <div #scroller class="flex-1 space-y-3 overflow-y-auto p-3 [scrollbar-width:thin]">
        <ng-content />
      </div>
      <button
        type="button"
        (click)="scrollToBottom()"
        aria-label="Scroll to bottom"
        class="absolute right-3 bottom-3 inline-flex size-7 items-center justify-center rounded-full border bg-background/90 text-foreground shadow-sm hover:bg-muted cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="m6 9 6 6 6-6"/></svg>
      </button>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ConversationComponent {
  @ViewChild('scroller', { static: true }) scroller!: ElementRef<HTMLElement>;
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('relative flex h-56 w-full flex-col overflow-hidden rounded-xl border bg-background', this.class())
  );

  scrollToBottom(): void {
    const el = this.scroller.nativeElement;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }
}
