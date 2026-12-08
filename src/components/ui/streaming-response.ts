import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export type StreamingResponseStatus = 'streaming' | 'complete' | 'error';
export type StreamingResponseFeedback = 'helpful' | 'not-helpful' | null;
export interface StreamingResponseSource {
  title: string;
  url: string;
}

/**
 * AI answer container with copy / retry / feedback actions and sources.
 * Content is projected; actions are rendered by the built-in footer.
 */
@Component({
  selector: 'ui-streaming-response',
  standalone: true,
  template: `
    <div data-slot="streaming-response" [attr.data-state]="status()" [attr.aria-busy]="streaming() ? 'true' : null" [class]="computedClass()">
      <div #content data-slot="streaming-response-content" [class]="contentClass()">
        <ng-content />
      </div>

      @if (sources()?.length) {
        <div data-slot="streaming-response-sources" class="text-xs text-muted-foreground">
          {{ sources()!.length }} {{ sources()!.length === 1 ? 'source' : 'sources' }}
        </div>
      }

      @if (showActions() && !streaming()) {
        <div data-slot="streaming-response-actions" [class]="actionsClass()">
          <button type="button" (click)="copy()" class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer">
            @if (copied()) {
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg> Copied
            } @else {
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg> Copy
            }
          </button>
          <button type="button" (click)="retry.emit()" class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg> Retry
          </button>
          <button type="button" (click)="setFeedback('helpful')" [attr.aria-pressed]="currentFeedback() === 'helpful'" class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer" [class.text-foreground]="currentFeedback() === 'helpful'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>
          </button>
          <button type="button" (click)="setFeedback('not-helpful')" [attr.aria-pressed]="currentFeedback() === 'not-helpful'" class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer" [class.text-foreground]="currentFeedback() === 'not-helpful'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>
          </button>
        </div>
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class StreamingResponseComponent {
  readonly status = input<StreamingResponseStatus>('complete');
  readonly copyText = input<string | undefined>(undefined);
  readonly feedback = input<StreamingResponseFeedback | undefined>(undefined);
  readonly sources = input<StreamingResponseSource[] | undefined>(undefined);
  readonly showActions = input<boolean>(true);
  readonly class = input<string>('');
  readonly contentClassIn = input<string>('', { alias: 'contentClass' });
  readonly actionsClassIn = input<string>('', { alias: 'actionsClass' });

  readonly retry = output<void>();
  readonly feedbackChange = output<StreamingResponseFeedback>();

  protected readonly copied = signal(false);
  protected readonly localFeedback = signal<StreamingResponseFeedback>(null);

  protected readonly streaming = computed(() => this.status() === 'streaming');

  protected readonly currentFeedback = computed(() => this.feedback() ?? this.localFeedback());

  protected readonly computedClass = computed(() => cn('flex w-full min-w-0 flex-col gap-2', this.class()));
  protected readonly contentClass = computed(() => cn('text-sm leading-relaxed', this.contentClassIn()));
  protected readonly actionsClass = computed(() => cn('flex items-center gap-1', this.actionsClassIn()));

  async copy(): Promise<void> {
    const text = this.copyText();
    try {
      await navigator.clipboard.writeText(text ?? '');
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1600);
    } catch {
      this.copied.set(false);
    }
  }

  setFeedback(v: Exclude<StreamingResponseFeedback, null>): void {
    const next = this.currentFeedback() === v ? null : v;
    this.localFeedback.set(next);
    this.feedbackChange.emit(next);
  }
}
