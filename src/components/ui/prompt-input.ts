import { Component, computed, input, model, output } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-prompt-input',
  standalone: true,
  template: `
    <div data-slot="prompt-input" [class]="computedClass()">
      <textarea
        rows="2"
        [value]="value()"
        [placeholder]="placeholder()"
        (input)="value.set($any($event.target).value)"
        (keydown.enter)="onEnter($event)"
        class="w-full resize-none bg-transparent px-3 pt-3 pb-2 text-sm outline-none placeholder:text-muted-foreground"
      ></textarea>
      <div class="flex items-center justify-between border-t px-3 py-2">
        <div class="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ng-content select="[slot=actions]" />
        </div>
        <button
          type="button"
          (click)="send()"
          [disabled]="!value().trim()"
          aria-label="Send message"
          class="inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:bg-primary/90 disabled:opacity-40 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
        </button>
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class PromptInputComponent {
  readonly value = model<string>('');
  readonly placeholder = input<string>('Ask anything...');
  readonly class = input<string>('');
  readonly submit = output<string>();

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full flex-col overflow-hidden rounded-xl border border-input bg-card text-card-foreground shadow-xs focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
      this.class()
    )
  );

  onEnter(event: Event): void {
    const ke = event as KeyboardEvent;
    if (!ke.shiftKey) {
      ke.preventDefault();
      this.send();
    }
  }

  send(): void {
    const text = this.value().trim();
    if (!text) return;
    this.submit.emit(text);
    this.value.set('');
  }
}
