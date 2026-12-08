import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';
import { UiClipboard } from '../clipboard/clipboard.component';

@Component({
  selector: 'ui-code-block',
  standalone: true,
  imports: [UiClipboard],
  template: `
    <div [class]="computedClass()">
      @if (filename() || language()) {
        <div class="flex items-center justify-between border-b border-border bg-muted/50 px-3 py-2">
          <div class="flex items-center gap-2 text-xs text-muted-foreground">
            @if (filename()) {
              <span class="font-medium text-foreground">{{ filename() }}</span>
            }
            @if (language()) {
              <span class="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{{ language() }}</span>
            }
          </div>
          <ui-clipboard [value]="code()" [showLabel]="true" />
        </div>
      }
      <pre class="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground"><code>{{ code() }}</code></pre>
    </div>
  `,
})
export class UiCodeBlock {
  readonly code = input.required<string>();
  readonly language = input<string>('');
  readonly filename = input<string>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border border-border bg-card', this.class()),
  );
}
