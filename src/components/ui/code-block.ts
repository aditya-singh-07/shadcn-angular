import { Component, computed, input, model, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export type CodeBlockDiffKind = 'add' | 'remove';
export type CodeBlockLevel = 'error' | 'warning' | 'info';
export type CodeBlockDiffSpec = Record<number, CodeBlockDiffKind> | number[];
export type CodeBlockLevelSpec = Record<number, CodeBlockLevel>;

interface RenderedLine {
  number: number;
  html: string;
  text: string;
  diff?: CodeBlockDiffKind;
  level?: CodeBlockLevel;
  highlighted?: boolean;
}

const KEYWORDS: Record<string, RegExp> = {
  default: /\b(const|let|var|function|return|if|else|for|while|class|interface|type|import|export|from|new|await|async|public|private|protected|extends|implements|implements|void|number|string|boolean|null|undefined|true|false|enum|switch|case|break|default|throw|try|catch|finally|as|of|in|this|super)\b/g,
};

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Minimal, dependency-free highlighter: comments, strings, numbers, keywords. */
function highlightLine(raw: string, language: string): string {
  let line = escapeHtml(raw);
  // strings
  line = line.replace(/(['"`])(?:(?!\1).)*\1/g, (m) => `<span style="color:var(--syntax-string,#16a34a)">${m}</span>`);
  // comments (// and #)
  const cIdx = Math.min(
    raw.includes('//') ? raw.indexOf('//') : Infinity,
    raw.trimStart().startsWith('#') ? raw.indexOf('#') : Infinity,
  );
  // simple: color whole trailing comment
  if (raw.includes('//')) {
    const i = raw.indexOf('//');
    const before = escapeHtml(raw.slice(0, i));
    const comment = escapeHtml(raw.slice(i));
    line = `${before}<span style="color:var(--syntax-comment,#94a3b8)">${comment}</span>`;
  } else {
    const kw = KEYWORDS['default'];
    line = line.replace(kw, (m) => `<span style="color:var(--syntax-keyword,#c026d3)">${m}</span>`);
    line = line.replace(/\b(\d+(\.\d+)?)\b/g, (m) => `<span style="color:var(--syntax-number,#ea580c)">${m}</span>`);
  }
  return line || '&nbsp;';
}

/** Full-featured code block: line numbers, copy, wrap, fold, diff, streaming. */
@Component({
  selector: 'ui-code-block',
  standalone: true,
  template: `
    <div data-slot="code-block" [attr.data-streaming]="streaming() ? '' : null" [class]="computedClass()">
      <div class="flex items-center justify-between border-b bg-muted/50 px-3.5 py-2">
        <span class="font-mono text-xs text-muted-foreground">{{ filename() || language() }}</span>
        <div class="flex items-center gap-1">
          <button
            type="button"
            (click)="wrap.set(!wrap())"
            [attr.aria-pressed]="wrap()"
            class="inline-flex items-center rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            {{ wrap() ? 'No wrap' : 'Wrap' }}
          </button>
          <button
            type="button"
            (click)="copy()"
            class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            @if (copied()) {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
              <span>Copied</span>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              <span>Copy</span>
            }
          </button>
        </div>
      </div>
      <div class="overflow-x-auto p-3 font-mono text-xs leading-relaxed" [style.max-height.px]="maxHeightPx()">
        @for (line of visibleLines(); track line.number) {
          <div
            class="flex gap-4"
            [attr.data-diff]="line.diff || null"
            [attr.data-level]="line.level || null"
            [style.background]="lineBg(line)"
          >
            @if (showLineNumbers()) {
              <span class="w-5 shrink-0 select-none text-right text-muted-foreground/50 tabular-nums">
                {{ line.number }}
              </span>
            }
            <span
              [class]="wrap() ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'"
              [attr.data-diff]="line.diff || null"
              [innerHTML]="line.html"
            ></span>
          </div>
        }
      </div>
    </div>
  `,
  host: { class: 'block w-full' },
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input<string>('typescript');
  readonly filename = input<string>('');
  readonly showLineNumbers = input<boolean>(true);
  readonly startLine = input<number>(1);
  readonly wrap = model<boolean>(false);
  readonly streaming = input<boolean>(false);
  readonly highlightSyntax = input<boolean>(true);
  readonly maxLines = input<number | undefined>(undefined);
  readonly highlightedLines = input<number[]>([]);
  readonly diff = input<CodeBlockDiffSpec | undefined>(undefined);
  readonly levels = input<CodeBlockLevelSpec>({});
  readonly class = input<string>('');

  protected readonly copied = signal(false);

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border bg-card text-card-foreground', this.class()),
  );

  protected readonly maxHeightPx = computed(() => {
    const m = this.maxLines();
    return m ? m * 20 + 24 : null;
  });

  protected readonly lines = computed<RenderedLine[]>(() => {
    const start = this.startLine();
    const langs = this.language();
    const diff = this.diff();
    const diffMap: Record<number, CodeBlockDiffKind> = {};
    if (Array.isArray(diff)) for (const n of diff) diffMap[n] = 'add';
    else if (diff) Object.assign(diffMap, diff);
    const hl = new Set(this.highlightedLines());
    const levels = this.levels();
    return this.code()
      .split('\n')
      .map((raw, i) => {
        const number = start + i;
        return {
          number,
          text: raw,
          html: this.highlightSyntax() ? highlightLine(raw, langs) : escapeHtml(raw) || '&nbsp;',
          diff: diffMap[number],
          level: levels[number],
          highlighted: hl.has(number),
        };
      });
  });

  protected readonly visibleLines = computed(() => {
    const m = this.maxLines();
    return m ? this.lines().slice(0, m) : this.lines();
  });

  protected lineBg(line: RenderedLine): string | null {
    if (line.diff === 'add') return 'color-mix(in oklch, var(--success) 8%, transparent)';
    if (line.diff === 'remove') return 'color-mix(in oklch, var(--destructive) 8%, transparent)';
    if (line.highlighted) return 'color-mix(in oklch, var(--primary) 6%, transparent)';
    if (line.level === 'error') return 'color-mix(in oklch, var(--destructive) 8%, transparent)';
    if (line.level === 'warning') return 'color-mix(in oklch, var(--warning) 10%, transparent)';
    if (line.level === 'info') return 'color-mix(in oklch, var(--info) 8%, transparent)';
    return null;
  }

  copy(): void {
    navigator.clipboard?.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
