import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';
import { CodeBlockComponent } from './code-block';

/**
 * Code block for AI/agent UIs that stays readable while code is still being
 * written. Built on `ui-code-block` with a bounded, auto-following body.
 */
@Component({
  selector: 'ui-streaming-code',
  standalone: true,
  imports: [CodeBlockComponent],
  template: `
    <div
      data-slot="streaming-code"
      [attr.data-status]="streaming() ? 'streaming' : 'complete'"
      [attr.aria-busy]="streaming() ? 'true' : null"
      [class]="computedClass()"
    >
      <ng-content select="[uiStreamingCodeHeader]" />
      <div
        data-slot="streaming-code-body"
        [attr.role]="streaming() ? 'log' : null"
        [attr.aria-live]="streaming() ? 'polite' : null"
        class="overflow-auto [scrollbar-width:thin]"
        [style.max-height]="'calc(' + visibleLines() + ' * 1.5rem + 1.5rem)'"
      >
        <ui-code-block
          [code]="code()"
          [language]="language()"
          [filename]="filename()"
          [showLineNumbers]="showLineNumbers()"
          [streaming]="streaming()"
          class="rounded-none border-0 bg-transparent"
        />
      </div>
      <ng-content select="[uiStreamingCodeActions]" />
    </div>
  `,
  host: { class: 'contents' },
})
export class StreamingCodeComponent {
  readonly code = input.required<string>();
  readonly language = input<string>('typescript');
  readonly filename = input<string>('');
  readonly streaming = input<boolean>(false);
  readonly showLineNumbers = input<boolean>(true);
  readonly visibleLines = input<number>(12);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col overflow-hidden rounded-xl border bg-card', this.class()),
  );
}

@Component({
  selector: 'ui-streaming-code-header, [uiStreamingCodeHeader]',
  standalone: true,
  template: `<div data-slot="streaming-code-header" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class StreamingCodeHeaderComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex min-h-10 items-center gap-2 border-b bg-muted/40 pr-2 text-sm', this.class()),
  );
}

@Component({
  selector: 'ui-streaming-code-actions, [uiStreamingCodeActions]',
  standalone: true,
  template: `<div data-slot="streaming-code-actions" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class StreamingCodeActionsComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('order-last flex min-h-12 items-center gap-2 border-t border-border px-3 py-2 text-sm animate-in fade-in-0', this.class()),
  );
}
