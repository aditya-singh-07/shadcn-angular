import { Component, computed, input, model, output } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-prompt-input',
  standalone: true,
  template: `
    <form
      (submit)="onSubmit($event)"
      [class]="computedClass()"
    >
      <textarea
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        rows="2"
        (input)="onInput($event)"
        (keydown.enter)="onEnter($event)"
        class="w-full resize-none bg-transparent px-3 pt-3 pb-2 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
      ></textarea>
      <div class="flex items-center justify-between gap-2 px-3 pb-2.5">
        <div class="flex items-center gap-1.5">
          <ng-content select="[promptActions]" />
        </div>
        <button
          type="submit"
          [disabled]="disabled() || !value().trim()"
          class="inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:bg-primary/80 disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
          aria-label="Send prompt"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
        </button>
      </div>
    </form>
  `,
})
export class UiPromptInput {
  readonly placeholder = input<string>('Ask anything...');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly value = model<string>('');
  readonly submitted = output<string>();

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full flex-col rounded-xl border border-input bg-background shadow-xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
      this.class(),
    ),
  );

  onInput(e: Event) {
    this.value.set((e.target as HTMLTextAreaElement).value);
  }

  onEnter(e: Event) {
    const ke = e as KeyboardEvent;
    if (!ke.shiftKey) {
      ke.preventDefault();
      this.submit();
    }
  }

  onSubmit(e: Event) {
    e.preventDefault();
    this.submit();
  }

  private submit() {
    const text = this.value().trim();
    if (!text || this.disabled()) return;
    this.submitted.emit(text);
    this.value.set('');
  }
}
