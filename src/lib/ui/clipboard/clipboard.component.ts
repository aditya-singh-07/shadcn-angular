import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-clipboard',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="copy()"
      [class]="computedClass()"
      [attr.aria-label]="copied() ? 'Copied' : 'Copy to clipboard'"
    >
      @if (copied()) {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
        @if (showLabel()) { <span>Copied</span> }
      } @else {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        @if (showLabel()) { <span>Copy</span> }
      }
    </button>
  `,
})
export class UiClipboard {
  readonly value = input.required<string>();
  readonly showLabel = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly copied = signal(false);

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer',
      this.class(),
    ),
  );

  async copy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(this.value());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    }
  }
}
