import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface CodeToken {
  text: string;
  className: string;
}

const TOKEN_RE =
  /(\/\/.*$|#.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b(?:import|export|from|const|let|var|function|return|if|else|for|while|class|interface|type|new|await|async|public|private|protected|extends|implements|void|number|string|boolean|null|undefined|true|false|enum|switch|case|break|default|throw|try|catch|finally|as|of|in|this|super)\b|\b\d+(?:\.\d+)?\b)/gm;

export function tokenizeCodeLine(line: string): CodeToken[] {
  if (!line) return [{ text: ' ', className: '' }];
  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), className: '' });
    }
    const val = match[0];
    let className = 'text-violet-600 dark:text-violet-400';
    if (val.startsWith('//') || val.startsWith('#')) {
      className = 'text-muted-foreground/70 italic';
    } else if (val.startsWith("'") || val.startsWith('"') || val.startsWith('`')) {
      className = 'text-emerald-600 dark:text-emerald-400';
    } else if (/^\d/.test(val)) {
      className = 'text-amber-600 dark:text-amber-400';
    }
    tokens.push({ text: val, className });
    lastIndex = TOKEN_RE.lastIndex;
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), className: '' });
  }
  return tokens;
}

@Component({
  selector: 'ui-code-block',
  standalone: true,
  template: `
    <div data-slot="code-block" [class]="computedClass()">
      <div class="flex items-center justify-between border-b bg-muted/50 px-3.5 py-2">
        <span class="font-mono text-xs text-muted-foreground">
          {{ filename() || language() }}
        </span>
        <div class="flex items-center gap-1">
          <button
            type="button"
            (click)="wrap.set(!wrap())"
            [attr.aria-pressed]="wrap()"
            class="inline-flex h-7 items-center justify-center rounded-md px-2 text-xs whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            {{ wrap() ? 'No wrap' : 'Wrap' }}
          </button>
            <button
            type="button"
            (click)="copy()"
            [attr.aria-label]="copied() ? 'Copied' : 'Copy code'"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            @if (copied()) {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            }
          </button>
        </div>
      </div>
      <div class="overflow-x-auto p-3 font-mono text-[0.8125rem] leading-[1.5rem]">
        @for (tokens of tokenizedLines(); track $index) {
          <div class="flex gap-4">
            @if (showLineNumbers()) {
              <span class="w-5 shrink-0 select-none text-right text-muted-foreground/50 tabular-nums">
                {{ $index + 1 }}
              </span>
            }
            <span [class]="wrap() ? 'min-w-0 flex-1 whitespace-pre-wrap break-words' : 'whitespace-pre'">
              @for (tok of tokens; track $index) {
                <span [class]="tok.className">{{ tok.text }}</span>
              }
            </span>
          </div>
        }
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input<string>('typescript');
  readonly filename = input<string>('');
  readonly showLineNumbers = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly copied = signal(false);
  protected readonly wrap = signal(false);

  protected readonly tokenizedLines = computed(() =>
    this.code().split('\n').map((line) => tokenizeCodeLine(line))
  );

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border bg-card text-card-foreground', this.class())
  );

  copy(): void {
    navigator.clipboard?.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
