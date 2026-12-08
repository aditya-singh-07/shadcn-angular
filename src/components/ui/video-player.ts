import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-video-player',
  standalone: true,
  template: `
    <div data-slot="video-player" [class]="computedClass()">
      <div class="relative flex aspect-video w-full items-center justify-center bg-black/90 text-white">
        @if (src()) {
          <video #vid [src]="src()" class="size-full object-cover" [muted]="muted()"></video>
        } @else {
          <div class="text-xs text-white/70">Video Stream Ready</div>
        }
        <div class="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-3 py-2.5 text-xs text-white">
          <button
            type="button"
            (click)="playing.set(!playing())"
            class="inline-flex size-7 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 cursor-pointer"
            [attr.aria-label]="playing() ? 'Pause' : 'Play'"
          >
            {{ playing() ? '❚❚' : '▶' }}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            [value]="progress()"
            (input)="progress.set(+$any($event.target).value)"
            aria-label="Seek"
            class="h-1 flex-1 accent-white cursor-pointer"
          />
          <button
            type="button"
            (click)="muted.set(!muted())"
            class="rounded px-1.5 py-0.5 text-[11px] hover:bg-white/20 cursor-pointer"
          >
            {{ muted() ? 'Muted' : 'Sound' }}
          </button>
        </div>
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class VideoPlayerComponent {
  readonly src = input<string>('');
  readonly class = input<string>('');
  protected readonly playing = signal(false);
  protected readonly muted = signal(false);
  protected readonly progress = signal(25);

  protected readonly computedClass = computed(() =>
    cn('overflow-hidden rounded-xl border bg-black', this.class())
  );
}
