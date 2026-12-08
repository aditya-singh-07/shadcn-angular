import { Component, computed, input, output } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-attachment',
  standalone: true,
  template: `
    <div data-slot="attachment" [class]="computedClass()">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
      <span class="truncate font-medium">{{ name() }}</span>
      @if (size()) {
        <span class="text-muted-foreground">{{ size() }}</span>
      }
      @if (removable()) {
        <button
          type="button"
          (click)="remove.emit()"
          aria-label="Remove attachment"
          class="ml-1 inline-flex size-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
        >×</button>
      }
    </div>
  `,
})
export class AttachmentComponent {
  readonly name = input.required<string>();
  readonly size = input<string>('');
  readonly removable = input<boolean>(true);
  readonly class = input<string>('');
  readonly remove = output<void>();

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex max-w-56 items-center gap-1.5 rounded-lg border bg-muted/50 px-2.5 py-1 text-xs',
      this.class()
    )
  );
}
