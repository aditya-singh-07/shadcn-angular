import {
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';
import { tokenizeCodeLine } from './code-block';

@Component({
  selector: 'ui-streaming-code',
  standalone: true,
  template: `
    <div
      data-slot="streaming-code"
      [attr.data-status]="isStreaming() ? 'streaming' : 'complete'"
      [attr.aria-busy]="isStreaming() || null"
      [class]="computedClass()"
    >
      <div
        data-slot="streaming-code-header"
        class="flex min-h-10 items-center gap-2 border-b bg-muted/40 px-3.5 pr-2"
      >
        <div data-slot="streaming-code-title" class="flex min-w-0 items-center gap-2 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 shrink-0" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>
          <span class="truncate font-mono text-xs font-medium text-foreground">{{ filename() }}</span>
        </div>

        <span class="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
          {{ language() }}
        </span>

        <span
          data-slot="streaming-code-status"
          [attr.data-status]="isStreaming() ? 'streaming' : 'complete'"
          [class]="
            'ml-auto inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-xs font-normal ' +
            (isStreaming()
              ? 'border-border bg-background text-muted-foreground'
              : 'border-success/20 bg-success/10 text-success')
          "
        >
          @if (isStreaming()) {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3 animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            <span>Writing</span>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
            <span>Ready</span>
          }
        </span>

        <button
          type="button"
          (click)="copy()"
          [attr.aria-label]="copied() ? 'Copied' : 'Copy code'"
          class="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          @if (copied()) {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          }
        </button>
      </div>

      <div
        #bodyEl
        data-slot="streaming-code-body"
        [attr.role]="isStreaming() ? 'log' : null"
        [style.max-height.px]="visibleLines() * 20 + 24"
        class="overflow-auto p-3 font-mono text-xs leading-5 [scrollbar-width:thin] motion-safe:scroll-smooth"
      >
        @for (line of visibleLinesList(); track $index) {
          <div class="flex gap-4">
            @if (showLineNumbers()) {
              <span class="w-5 shrink-0 select-none text-right text-muted-foreground/50 tabular-nums">
                {{ $index + 1 }}
              </span>
            }
            <span class="whitespace-pre">
              @for (tok of tokenize(line); track $index) {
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
export class StreamingCodeComponent implements OnDestroy {
  @ViewChild('bodyEl') bodyEl?: ElementRef<HTMLElement>;

  readonly code = input.required<string>();
  readonly filename = input<string>('lib/utils.ts');
  readonly language = input<string>('typescript');
  readonly streaming = input<boolean | undefined>(undefined);
  readonly showLineNumbers = input<boolean>(true);
  readonly visibleLines = input<number>(10);
  readonly speedMs = input<number>(220);
  readonly class = input<string>('');

  protected readonly copied = signal(false);
  private readonly lineCount = signal(1);
  private timer: ReturnType<typeof setTimeout> | null = null;

  private readonly allLines = computed(() => this.code().split('\n'));

  protected readonly isStreaming = computed(() => {
    const s = this.streaming();
    if (s !== undefined) return s;
    return this.lineCount() < this.allLines().length;
  });

  protected readonly visibleLinesList = computed(() => {
    if (this.streaming() !== undefined) return this.allLines();
    return this.allLines().slice(0, this.lineCount());
  });

  protected readonly computedClass = computed(() =>
    cn('w-full overflow-hidden rounded-xl border bg-card text-card-foreground', this.class())
  );

  constructor() {
    effect(
      () => {
        const lines = this.allLines();
        if (this.streaming() !== undefined) {
          this.stop();
          return;
        }
        this.startLineStream(lines.length);
      },
      { allowSignalWrites: true }
    );
  }

  protected readonly tokenize = tokenizeCodeLine;

  replay(): void {
    this.startLineStream(this.allLines().length);
  }

  copy(): void {
    navigator.clipboard?.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }

  private startLineStream(total: number): void {
    this.stop();
    if (this.speedMs() <= 0 || total <= 1) {
      this.lineCount.set(total);
      return;
    }
    this.lineCount.set(1);
    const tick = () => {
      const next = this.lineCount() + 1;
      this.lineCount.set(next);
      queueMicrotask(() => {
        const el = this.bodyEl?.nativeElement;
        if (el) el.scrollTop = el.scrollHeight;
      });
      if (next < total) {
        this.timer = setTimeout(tick, this.speedMs());
      } else {
        this.timer = null;
      }
    };
    this.timer = setTimeout(tick, this.speedMs());
  }

  private stop(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  ngOnDestroy(): void {
    this.stop();
  }
}
