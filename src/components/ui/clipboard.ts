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

/* ---- Composable clipboard family (mirrors source) ---- */

import { Directive, InjectionToken, inject } from '@angular/core';

interface ClipboardCtx {
  value: () => string;
  copied: () => boolean;
  copy: () => void;
}

export const CLIPBOARD_CTX = new InjectionToken<ClipboardCtx>('CLIPBOARD_CTX');

@Component({
  selector: 'ui-clipboard-root',
  standalone: true,
  template: `<div data-slot="clipboard" [class]="computedClass()"><ng-content /></div>`,
  providers: [
    {
      provide: CLIPBOARD_CTX,
      useFactory: (self: ClipboardRootComponent): ClipboardCtx => ({
        value: () => self.value(),
        copied: () => self.copied(),
        copy: () => self.copy(),
      }),
      deps: [forwardRef(() => ClipboardRootComponent)],
    },
  ],
  host: { class: 'contents' },
})
export class ClipboardRootComponent {
  readonly value = input.required<string>();
  readonly timeout = input<number>(2000);
  readonly class = input<string>('');
  protected readonly copied = signal(false);
  protected readonly computedClass = computed(() => cn('flex w-full flex-col gap-2', this.class()));

  copy(): void {
    navigator.clipboard?.writeText(this.value());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), this.timeout());
  }
}

import { forwardRef } from '@angular/core';

@Directive({ selector: '[uiClipboardLabel], ui-clipboard-label', standalone: true, host: { 'data-slot': 'clipboard-label', class: 'block text-sm font-medium data-[disabled]:opacity-50' } })
export class ClipboardLabelDirective {}

@Directive({ selector: '[uiClipboardControl], ui-clipboard-control', standalone: true, host: { 'data-slot': 'clipboard-control', class: 'flex h-8 items-center gap-1 rounded-lg border border-input px-2 py-1 dark:bg-input/30 has-[[data-slot=clipboard-input]:focus-visible]:border-ring has-[[data-slot=clipboard-input]:focus-visible]:ring-3 has-[[data-slot=clipboard-input]:focus-visible]:ring-ring/50' } })
export class ClipboardControlDirective {}

@Directive({ selector: 'input[uiClipboardInput], ui-clipboard-input', standalone: true, host: { 'data-slot': 'clipboard-input', class: 'min-w-0 flex-1 truncate bg-transparent font-mono text-xs text-muted-foreground outline-none' } })
export class ClipboardInputDirective {}

@Directive({ selector: '[uiClipboardValueText], ui-clipboard-value-text', standalone: true, host: { 'data-slot': 'clipboard-value-text', class: 'truncate' } })
export class ClipboardValueTextDirective {}

@Directive({
  selector: '[uiClipboardTrigger], [uiClipboardInputTrigger]',
  standalone: true,
  host: { 'data-slot': 'clipboard-trigger', type: 'button', '(click)': 'ctx?.copy()' },
})
export class ClipboardTriggerDirective {
  protected readonly ctx = inject(CLIPBOARD_CTX, { optional: true });
}

@Directive({ selector: '[uiClipboardIndicator], ui-clipboard-indicator', standalone: true, host: { 'data-slot': 'clipboard-indicator', '[attr.data-copied]': 'ctx?.copied() ? "" : null', class: 'inline-flex shrink-0 items-center gap-1.5 data-[copied]:text-primary data-[copied]:animate-in data-[copied]:zoom-in-75' } })
export class ClipboardIndicatorDirective {
  protected readonly ctx = inject(CLIPBOARD_CTX, { optional: true });
}
