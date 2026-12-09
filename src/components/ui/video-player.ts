import {
  Component,
  Directive,
  ElementRef,
  InjectionToken,
  ViewChild,
  computed,
  forwardRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

interface VideoPlayerCtx {
  playing: () => boolean;
  ended: () => boolean;
  muted: () => boolean;
  volume: () => number;
  currentTime: () => number;
  duration: () => number;
  bufferedPct: () => number;
  playbackRate: () => number;
  fullscreen: () => boolean;
  registerVideo: (el: HTMLVideoElement | null) => void;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  seekToPct: (pct: number) => void;
  setRate: (r: number) => void;
  togglePip: () => void;
  toggleFullscreen: () => void;
}

export const VIDEO_PLAYER_CTX = new InjectionToken<VideoPlayerCtx>('VIDEO_PLAYER_CTX');

@Component({
  selector: 'ui-video-player',
  standalone: true,
  providers: [
    {
      provide: VIDEO_PLAYER_CTX,
      useFactory: (self: VideoPlayerComponent): VideoPlayerCtx => ({
        playing: () => self.playing(),
        ended: () => self.ended(),
        muted: () => self.muted(),
        volume: () => self.volume(),
        currentTime: () => self.currentTime(),
        duration: () => self.duration(),
        bufferedPct: () => self.bufferedPct(),
        playbackRate: () => self.playbackRate(),
        fullscreen: () => self.fullscreen(),
        registerVideo: (el) => self.attachVideo(el),
        togglePlay: () => self.togglePlay(),
        toggleMute: () => self.toggleMute(),
        setVolume: (v) => self.setVolume(v),
        seekToPct: (pct) => self.seekToPct(pct),
        setRate: (r) => self.setRate(r),
        togglePip: () => self.togglePip(),
        toggleFullscreen: () => self.toggleFullscreen(),
      }),
      deps: [forwardRef(() => VideoPlayerComponent)],
    },
  ],
  template: `
    <div
      #rootEl
      tabindex="0"
      role="region"
      [attr.aria-label]="label() || 'Video player'"
      data-slot="video-player"
      [attr.data-playing]="playing() ? '' : null"
      [class]="computedClass()"
      (keydown)="onKeyDown($event)"
    >
      <ng-content />
      @if (src()) {
        <video
          #legacyVid
          [src]="src()"
          [poster]="poster()"
          [muted]="muted()"
          (click)="togglePlay()"
          (timeupdate)="syncFromVideo(legacyVid)"
          (loadedmetadata)="syncFromVideo(legacyVid)"
          (play)="playing.set(true); ended.set(false)"
          (pause)="playing.set(false)"
          (ended)="playing.set(false); ended.set(true)"
          class="absolute inset-0 size-full bg-black object-contain"
        ></video>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class VideoPlayerComponent {
  @ViewChild('rootEl', { static: true }) rootEl!: ElementRef<HTMLElement>;

  readonly label = input<string>('');
  readonly src = input<string>('');
  readonly poster = input<string>('');
  readonly class = input<string>('');

  readonly playing = signal(false);
  readonly ended = signal(false);
  readonly muted = signal(false);
  readonly volume = signal(1);
  readonly currentTime = signal(0);
  readonly duration = signal(0);
  readonly bufferedPct = signal(0);
  readonly playbackRate = signal(1);
  readonly fullscreen = signal(false);

  private videoEl: HTMLVideoElement | null = null;

  protected readonly computedClass = computed(() =>
    cn(
      'group/player relative aspect-video w-full overflow-hidden rounded-xl bg-black text-white outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] select-none',
      this.class()
    )
  );

  attachVideo(el: HTMLVideoElement | null): void {
    this.videoEl = el;
    if (!el) return;
    el.addEventListener('timeupdate', () => this.syncFromVideo(el));
    el.addEventListener('loadedmetadata', () => this.syncFromVideo(el));
    el.addEventListener('progress', () => this.syncFromVideo(el));
    el.addEventListener('play', () => {
      this.playing.set(true);
      this.ended.set(false);
    });
    el.addEventListener('pause', () => this.playing.set(false));
    el.addEventListener('ended', () => {
      this.playing.set(false);
      this.ended.set(true);
    });
  }

  syncFromVideo(el: HTMLVideoElement): void {
    this.currentTime.set(el.currentTime || 0);
    this.duration.set(el.duration || 0);
    this.muted.set(el.muted);
    this.volume.set(el.volume);
    if (el.buffered.length > 0 && el.duration > 0) {
      this.bufferedPct.set((el.buffered.end(el.buffered.length - 1) / el.duration) * 100);
    }
  }

  togglePlay(): void {
    const v = this.videoEl;
    if (!v) {
      this.playing.update((p) => !p);
      return;
    }
    if (v.paused || v.ended) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }

  toggleMute(): void {
    const next = !this.muted();
    this.muted.set(next);
    if (this.videoEl) this.videoEl.muted = next;
  }

  setVolume(val: number): void {
    const clamped = Math.min(1, Math.max(0, val));
    this.volume.set(clamped);
    this.muted.set(clamped === 0);
    if (this.videoEl) {
      this.videoEl.volume = clamped;
      this.videoEl.muted = clamped === 0;
    }
  }

  seekToPct(pct: number): void {
    const d = this.duration();
    if (!d || !this.videoEl) return;
    const t = (Math.min(100, Math.max(0, pct)) / 100) * d;
    this.videoEl.currentTime = t;
    this.currentTime.set(t);
  }

  setRate(rate: number): void {
    this.playbackRate.set(rate);
    if (this.videoEl) this.videoEl.playbackRate = rate;
  }

  togglePip(): void {
    const v = this.videoEl as (HTMLVideoElement & { requestPictureInPicture?: () => Promise<unknown> }) | null;
    if (!v) return;
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture?.().catch(() => {});
    } else {
      v.requestPictureInPicture?.().catch(() => {});
    }
  }

  toggleFullscreen(): void {
    const root = this.rootEl?.nativeElement;
    if (!root) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      this.fullscreen.set(false);
    } else {
      root.requestFullscreen?.().catch(() => {});
      this.fullscreen.set(true);
    }
  }

  onKeyDown(ev: KeyboardEvent): void {
    if (ev.key === ' ' || ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      this.togglePlay();
    } else if (ev.key.toLowerCase() === 'm') {
      this.toggleMute();
    } else if (ev.key.toLowerCase() === 'f') {
      this.toggleFullscreen();
    }
  }
}

@Component({
  selector: 'ui-video-player-video',
  standalone: true,
  template: `
    <video
      #vidEl
      data-slot="video-player-video"
      [src]="src()"
      [poster]="poster()"
      playsinline
      (click)="ctx.togglePlay()"
      class="absolute inset-0 size-full bg-black object-contain cursor-pointer"
    ></video>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerVideoComponent {
  @ViewChild('vidEl', { static: true }) set vidElRef(ref: ElementRef<HTMLVideoElement> | undefined) {
    this.ctx.registerVideo(ref?.nativeElement ?? null);
  }
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
  readonly src = input.required<string>();
  readonly poster = input<string>('');
}

@Component({
  selector: 'ui-video-player-default-overlays',
  standalone: true,
  template: `
    @if (!ctx.playing()) {
      <button
        type="button"
        data-slot="video-player-big-play"
        (click)="ctx.togglePlay()"
        aria-label="Play video"
        class="absolute top-1/2 left-1/2 z-10 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-black/65 md:size-16 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="ml-0.5 size-6 md:size-7"><polygon points="6 3 20 12 6 21 6 3"/></svg>
      </button>
    }
  `,
  host: { class: 'contents' },
})
export class VideoPlayerDefaultOverlaysComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
}

@Component({
  selector: 'ui-video-player-controls',
  standalone: true,
  template: `
    <div
      data-slot="video-player-controls"
      class="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pt-8 pb-2.5"
    >
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerControlsComponent {}

@Component({
  selector: 'ui-video-player-seek',
  standalone: true,
  template: `
    <div data-slot="video-player-seek" class="group/seek relative flex h-4 w-full items-center">
      <div class="relative h-1 w-full overflow-hidden rounded-full bg-white/25 transition-[height] group-hover/seek:h-1.5">
        <div class="absolute inset-y-0 left-0 bg-white/35" [style.width.%]="ctx.bufferedPct()"></div>
        <div class="absolute inset-y-0 left-0 bg-white" [style.width.%]="progressPct()"></div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="0.1"
        [value]="progressPct()"
        (input)="ctx.seekToPct(+$any($event.target).value)"
        aria-label="Seek"
        class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerSeekComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
  protected readonly progressPct = computed(() => {
    const d = this.ctx.duration();
    return d > 0 ? Math.min(100, (this.ctx.currentTime() / d) * 100) : 0;
  });
}

@Component({
  selector: 'ui-video-player-control-bar',
  standalone: true,
  template: `
    <div data-slot="video-player-control-bar" class="flex items-center gap-1">
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerControlBarComponent {}

@Component({
  selector: 'ui-video-player-play-button',
  standalone: true,
  template: `
    <button
      type="button"
      data-slot="video-player-play-button"
      (click)="ctx.togglePlay()"
      [attr.aria-label]="ctx.playing() ? 'Pause' : 'Play'"
      class="inline-flex size-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
    >
      @if (ctx.ended()) {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
      } @else if (ctx.playing()) {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
      } @else {
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4"><polygon points="6 3 20 12 6 21 6 3"/></svg>
      }
    </button>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerPlayButtonComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
}

@Component({
  selector: 'ui-video-player-volume',
  standalone: true,
  template: `
    <div data-slot="video-player-volume" class="group/vol flex items-center gap-1">
      <button
        type="button"
        (click)="ctx.toggleMute()"
        [attr.aria-label]="ctx.muted() ? 'Unmute' : 'Mute'"
        class="inline-flex size-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
      >
        @if (ctx.muted() || ctx.volume() === 0) {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
        } @else if (ctx.volume() < 0.5) {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/></svg>
        } @else {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
        }
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        [value]="ctx.muted() ? 0 : ctx.volume()"
        (input)="ctx.setVolume(+$any($event.target).value)"
        aria-label="Volume"
        class="h-1 w-0 accent-white opacity-0 transition-all duration-150 group-hover/vol:w-16 group-hover/vol:opacity-100 cursor-pointer"
      />
    </div>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerVolumeComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
}

@Component({
  selector: 'ui-video-player-time-display',
  standalone: true,
  template: `
    <span data-slot="video-player-time-display" class="px-1.5 text-xs text-white/90 tabular-nums">
      {{ current() }} / {{ total() }}
    </span>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerTimeDisplayComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
  protected readonly current = computed(() => formatTime(this.ctx.currentTime()));
  protected readonly total = computed(() => formatTime(this.ctx.duration()));
}

@Directive({
  selector: 'ui-video-player-spacer, [uiVideoPlayerSpacer]',
  standalone: true,
  host: { class: 'flex-1' },
})
export class VideoPlayerSpacerDirective {}

@Component({
  selector: 'ui-video-player-settings',
  standalone: true,
  template: `
    <div class="relative">
      <button
        type="button"
        (click)="menuOpen.set(!menuOpen())"
        aria-label="Playback settings"
        class="inline-flex size-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
      </button>
      @if (menuOpen()) {
        <div class="absolute right-0 bottom-11 z-30 min-w-28 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
          @for (rate of rates; track rate) {
            <button
              type="button"
              (click)="ctx.setRate(rate); menuOpen.set(false)"
              class="flex w-full items-center justify-between rounded-md px-2 py-1 text-xs hover:bg-accent hover:text-accent-foreground cursor-pointer"
            >
              <span>{{ rate }}x</span>
              @if (ctx.playbackRate() === rate) {
                <span>✓</span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerSettingsComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
  protected readonly menuOpen = signal(false);
  protected readonly rates = [0.5, 1, 1.25, 1.5, 2];
}

@Component({
  selector: 'ui-video-player-pip-button',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="ctx.togglePip()"
      aria-label="Picture in picture"
      class="inline-flex size-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"/><rect width="10" height="7" x="12" y="13" rx="2"/></svg>
    </button>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerPipButtonComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
}

@Component({
  selector: 'ui-video-player-fullscreen-button',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="ctx.toggleFullscreen()"
      aria-label="Fullscreen"
      class="inline-flex size-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 cursor-pointer"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
    </button>
  `,
  host: { class: 'contents' },
})
export class VideoPlayerFullscreenButtonComponent {
  protected readonly ctx = inject(VIDEO_PLAYER_CTX);
}
