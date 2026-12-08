import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-clipboard',
  standalone: true,
  template: `
    @if (variant() === 'input') {
      <div [class]="groupClass()">
        <input
          type="text"
          readonly
          [value]="value()"
          class="h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-sm font-mono outline-none select-all"
        />
        <button
          type="button"
          (click)="copy()"
          [attr.aria-label]="copied() ? 'Copied' : 'Copy to clipboard'"
          class="mr-1 inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          @if (copied()) {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          }
        </button>
      </div>
    } @else {
      <button
        type="button"
        (click)="copy()"
        [class]="computedClass()"
        [attr.aria-label]="copied() ? 'Copied' : 'Copy to clipboard'"
      >
        @if (copied()) {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
          <span>{{ copiedLabel() }}</span>
        } @else {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          <span>{{ label() }}</span>
        }
      </button>
    }
  `,
})
export class ClipboardComponent {
  readonly value = input.required<string>();
  readonly variant = input<'button' | 'input'>('button');
  readonly label = input<string>('Copy');
  readonly copiedLabel = input<string>('Copied');
  readonly class = input<string>('');

  protected readonly copied = signal(false);

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-8 items-center gap-1.5 rounded-lg border border-input bg-background px-2.5 text-xs font-medium transition-colors hover:bg-muted cursor-pointer',
      this.class()
    )
  );

  protected readonly groupClass = computed(() =>
    cn(
      'flex h-8 w-full items-center rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30',
      this.class()
    )
  );

  copy(): void {
    navigator.clipboard?.writeText(this.value());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }
}
