import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

export type ShineBorderVariant = 'sweep' | 'beam' | 'aurora' | 'dashed';

@Component({
  selector: 'ui-shine-border',
  standalone: true,
  template: `
    @if (overlay()) {
      @if (glow()) {
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -inset-1 rounded-[inherit] opacity-40 blur-md"
          [style]="borderStyle()"
        ></div>
      }
      <div
        aria-hidden="true"
        data-slot="shine-border"
        class="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        [style]="maskStyle()"
      ></div>
    } @else {
      <div data-slot="shine-border-container" [class]="containerClass()">
        @if (glow()) {
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -inset-1 rounded-[inherit] opacity-40 blur-md"
            [style]="borderStyle()"
          ></div>
        }
        <div
          aria-hidden="true"
          data-slot="shine-border"
          class="pointer-events-none absolute inset-0 rounded-[inherit]"
          [style]="maskStyle()"
        ></div>
        <div class="relative z-10">
          <ng-content />
        </div>
      </div>
    }
  `,
  host: {
    '[class]': 'overlay() ? "contents" : "block"',
  },
})
export class ShineBorderComponent {
  readonly overlay = input<boolean>(false);
  readonly variant = input<ShineBorderVariant>('beam');
  readonly borderWidth = input<number>(1.5);
  readonly duration = input<number>(6);
  readonly color = input<string | string[]>(['#6366f1', '#ec4899', '#f59e0b']);
  readonly glow = input<boolean>(false);
  readonly reverse = input<boolean>(false);
  readonly paused = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly containerClass = computed(() =>
    cn(
      'relative isolate rounded-xl border border-border/50 bg-card p-4 text-card-foreground shadow-xs',
      this.class()
    )
  );

  protected readonly borderStyle = computed<Record<string, string>>(() => {
    const v = this.variant();
    const c = this.color();
    const colors = Array.isArray(c) ? c : [c];
    const stops = colors.join(',');
    const dur = this.duration();

    let backgroundImage: string;
    let animation: string;
    if (v === 'beam') {
      backgroundImage = `conic-gradient(from var(--shine-angle), transparent 0deg 250deg, ${stops}, transparent 340deg 360deg)`;
      animation = `shine-spin ${dur}s linear infinite`;
    } else if (v === 'aurora') {
      backgroundImage = `conic-gradient(from var(--shine-angle), ${stops}, ${colors[0]})`;
      animation = `shine-spin ${dur}s linear infinite`;
    } else if (v === 'dashed') {
      const dash = `${colors[0]} 0 50%, transparent 50% 100%`;
      backgroundImage = `linear-gradient(90deg,${dash}),linear-gradient(90deg,${dash}),linear-gradient(0deg,${dash}),linear-gradient(0deg,${dash})`;
      animation = `shine-dash ${dur}s linear infinite`;
    } else {
      backgroundImage = `radial-gradient(transparent, transparent, ${stops}, transparent, transparent)`;
      animation = `shine-sweep ${dur}s linear infinite`;
    }

    const styles: Record<string, string> = {
      padding: `${this.borderWidth()}px`,
      'background-image': backgroundImage,
      animation,
      'animation-direction': this.reverse() ? 'reverse' : 'normal',
      'animation-play-state': this.paused() ? 'paused' : 'running',
    };

    if (v === 'sweep') {
      styles['background-size'] = '300% 300%';
    } else if (v === 'dashed') {
      styles['--shine-dash'] = '16px';
      styles['background-size'] = '16px 100%, 16px 100%, 100% 16px, 100% 16px';
      styles['background-repeat'] = 'repeat-x, repeat-x, repeat-y, repeat-y';
      styles['background-position'] = '0 0, 0 100%, 0 0, 100% 0';
    }

    return styles;
  });

  protected readonly maskStyle = computed<Record<string, string>>(() => ({
    ...this.borderStyle(),
    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    '-webkit-mask': 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    'mask-composite': 'exclude',
    '-webkit-mask-composite': 'xor',
  }));
}
