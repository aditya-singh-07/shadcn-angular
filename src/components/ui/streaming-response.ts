import {
  Component,
  OnDestroy,
  computed,
  effect,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

export type StreamingResponseStatus = 'streaming' | 'complete' | 'error';
export type StreamingResponseFeedback = 'helpful' | 'not-helpful' | null;

export interface StreamingResponseSource {
  title: string;
  url: string;
}

@Component({
  selector: 'ui-streaming-response',
  standalone: true,
  template: `
    <div
      data-slot="streaming-response"
      [attr.data-state]="resolvedStatus()"
      [attr.aria-busy]="isStreaming() || null"
      [class]="computedClass()"
    >
      <div
        data-slot="streaming-response-content"
        aria-live="polite"
        class="text-foreground min-w-0 text-sm leading-6 wrap-break-word [&>*+*]:mt-3 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary [&_:is(p,li)>code]:rounded [&_:is(p,li)>code]:bg-muted [&_:is(p,li)>code]:px-1.5 [&_:is(p,li)>code]:py-0.5 [&_:is(p,li)>code]:font-mono [&_:is(p,li)>code]:text-xs [&>ol]:list-decimal [&>ol]:pl-5 [&>ul]:list-disc [&>ul]:pl-5 [&_li]:my-1 [&>pre]:overflow-x-auto [&>pre]:rounded-lg [&>pre]:bg-muted [&>pre]:p-3 [&>pre]:font-mono [&>pre]:text-xs"
      >
        @if (text()) {
          @for (para of paragraphs(); track $index) {
            <p>{{ para }}</p>
          }
        } @else {
          <ng-content />
        }
      </div>

      @if (showActions() && !isStreaming()) {
        <div
          data-slot="streaming-response-actions"
          class="animate-in fade-in-0 flex flex-col gap-2 duration-300 motion-safe:slide-in-from-bottom-1"
        >
          <div class="text-muted-foreground -ml-1.5 flex min-h-7 flex-wrap items-center gap-0.5">
            @if (resolvedStatus() === 'error') {
              <p class="text-destructive mr-1.5 ml-1.5 flex items-center gap-1.5 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                Something went wrong.
              </p>
            }

            <button
              type="button"
              data-slot="streaming-response-copy"
              (click)="copy()"
              [attr.aria-label]="copied() ? 'Copied' : 'Copy'"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 cursor-pointer"
            >
              @if (copied()) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 text-success" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              }
            </button>

            <button
              type="button"
              data-slot="streaming-response-retry"
              (click)="onRetry()"
              aria-label="Retry"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>

            @if (resolvedStatus() === 'complete') {
              <button
                type="button"
                aria-label="Helpful"
                [attr.aria-pressed]="feedback() === 'helpful'"
                (click)="toggleFeedback('helpful')"
                [class]="
                  'inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-muted hover:text-foreground cursor-pointer ' +
                  (feedback() === 'helpful' ? 'bg-muted text-foreground' : 'text-muted-foreground')
                "
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>
              </button>
              <button
                type="button"
                aria-label="Not helpful"
                [attr.aria-pressed]="feedback() === 'not-helpful'"
                (click)="toggleFeedback('not-helpful')"
                [class]="
                  'inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-muted hover:text-foreground cursor-pointer ' +
                  (feedback() === 'not-helpful' ? 'bg-muted text-foreground' : 'text-muted-foreground')
                "
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>
              </button>
            }

            @if (sources().length) {
              <button
                type="button"
                data-slot="streaming-response-sources-trigger"
                (click)="sourcesOpen.set(!sourcesOpen())"
                [attr.aria-expanded]="sourcesOpen()"
                class="ml-auto inline-flex h-7 items-center gap-1.5 rounded-full pr-2 pl-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <span class="flex -space-x-1.5" aria-hidden="true">
                  @for (src of sources().slice(0, 3); track src.url) {
                    <span class="inline-flex size-5 items-center justify-center rounded-full bg-muted text-[0.625rem] font-medium uppercase text-foreground ring-2 ring-background">
                      {{ domain(src.url).charAt(0) }}
                    </span>
                  }
                </span>
                <span>{{ sources().length }} {{ sources().length === 1 ? 'source' : 'sources' }}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="size-3.5 transition-transform duration-200"
                  [class.rotate-180]="sourcesOpen()"
                  aria-hidden="true"
                ><path d="m6 9 6 6 6-6"/></svg>
              </button>
            }
          </div>

          @if (sources().length && sourcesOpen()) {
            <ol
              data-slot="streaming-response-sources"
              class="flex flex-col gap-1 rounded-xl border p-1 animate-in fade-in-0 slide-in-from-top-1 duration-150"
            >
              @for (src of sources(); track src.url; let idx = $index) {
                <li>
                  <a
                    [href]="src.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-muted"
                  >
                    <span class="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[0.625rem] font-medium uppercase">
                      {{ domain(src.url).charAt(0) }}
                    </span>
                    <span class="min-w-0 flex-1">
                      <span class="block truncate font-medium text-foreground">{{ src.title }}</span>
                      <span class="block truncate text-muted-foreground">{{ domain(src.url) }}</span>
                    </span>
                    <span class="text-muted-foreground tabular-nums">{{ idx + 1 }}</span>
                  </a>
                </li>
              }
            </ol>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class StreamingResponseComponent implements OnDestroy {
  readonly text = input<string>('');
  readonly status = input<StreamingResponseStatus | undefined>(undefined);
  readonly speedMs = input<number>(45);
  readonly showActions = input<boolean>(true);
  readonly sources = input<StreamingResponseSource[]>([]);
  readonly class = input<string>('');

  readonly retry = output<void>();
  readonly feedback = model<StreamingResponseFeedback>(null);

  protected readonly sourcesOpen = signal(false);
  protected readonly copied = signal(false);
  private readonly wordCount = signal(0);
  private timer: ReturnType<typeof setTimeout> | null = null;

  private readonly tokens = computed(() => this.text().match(/\S+\s*/g) ?? []);

  protected readonly isStreaming = computed(() => {
    const s = this.status();
    if (s !== undefined) return s === 'streaming';
    return this.text().length > 0 && this.wordCount() < this.tokens().length;
  });

  protected readonly resolvedStatus = computed<StreamingResponseStatus>(() => {
    const s = this.status();
    if (s !== undefined) return s;
    return this.isStreaming() ? 'streaming' : 'complete';
  });

  protected readonly visibleText = computed(() => {
    if (!this.text()) return '';
    if (this.status() !== undefined) return this.text();
    return this.tokens().slice(0, this.wordCount()).join('');
  });

  protected readonly paragraphs = computed(() =>
    this.visibleText()
      .split('\n\n')
      .filter((p) => p.length > 0)
  );

  protected readonly computedClass = computed(() =>
    cn('flex w-full min-w-0 flex-col gap-2', this.class())
  );

  constructor() {
    effect(
      () => {
        const t = this.text();
        if (!t || this.status() !== undefined) {
          this.stop();
          return;
        }
        this.startStream();
      },
      { allowSignalWrites: true }
    );
  }

  replay(): void {
    this.startStream();
  }

  onRetry(): void {
    this.retry.emit();
    if (this.text() && this.status() === undefined) {
      this.replay();
    }
  }

  toggleFeedback(val: Exclude<StreamingResponseFeedback, null>): void {
    this.feedback.update((cur) => (cur === val ? null : val));
  }

  copy(): void {
    navigator.clipboard?.writeText(this.text());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }

  domain(url: string): string {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  private startStream(): void {
    this.stop();
    const total = this.tokens().length;
    if (this.speedMs() <= 0) {
      this.wordCount.set(total);
      return;
    }
    this.wordCount.set(0);
    const tick = () => {
      const next = this.wordCount() + 1;
      this.wordCount.set(next);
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
