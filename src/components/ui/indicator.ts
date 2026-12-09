import { Component, computed, input } from '@angular/core';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export type IndicatorShape = 'rect' | 'circle';
export type IndicatorPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top'
  | 'bottom';
export type IndicatorTone = 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info';
export type IndicatorSize = 'sm' | 'default' | 'lg';
export type IndicatorEffect = 'none' | 'pulse' | 'ping' | 'spin';

const POSITION_CLASSES: Record<IndicatorPosition, string> = {
  'top-right':
    'top-0 right-0 translate-x-1/2 -translate-y-1/2 group-data-[shape=circle]/indicator:top-[14.6%] group-data-[shape=circle]/indicator:right-[14.6%]',
  'top-left':
    'top-0 left-0 -translate-x-1/2 -translate-y-1/2 group-data-[shape=circle]/indicator:top-[14.6%] group-data-[shape=circle]/indicator:left-[14.6%]',
  'bottom-right':
    'right-0 bottom-0 translate-x-1/2 translate-y-1/2 group-data-[shape=circle]/indicator:right-[14.6%] group-data-[shape=circle]/indicator:bottom-[14.6%]',
  'bottom-left':
    'bottom-0 left-0 -translate-x-1/2 translate-y-1/2 group-data-[shape=circle]/indicator:bottom-[14.6%] group-data-[shape=circle]/indicator:left-[14.6%]',
  top: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
  bottom: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
};

const TONE: Record<IndicatorTone, { badge: string; halo: string; ring: string }> = {
  default: { badge: 'bg-primary text-primary-foreground', halo: 'bg-primary', ring: 'border-primary' },
  secondary: { badge: 'bg-muted-foreground text-background', halo: 'bg-muted-foreground', ring: 'border-muted-foreground' },
  destructive: { badge: 'bg-destructive text-white', halo: 'bg-destructive', ring: 'border-destructive' },
  success: { badge: 'bg-success text-black', halo: 'bg-success', ring: 'border-success' },
  warning: { badge: 'bg-warning text-black', halo: 'bg-warning', ring: 'border-warning' },
  info: { badge: 'bg-info text-white', halo: 'bg-info', ring: 'border-info' },
};

const SIZE: Record<IndicatorSize, { pill: string; dot: string }> = {
  sm: { pill: 'h-4 min-w-4 px-1 text-[0.625rem]', dot: 'size-2' },
  default: { pill: 'h-5 min-w-5 px-1 text-xs', dot: 'size-2.5' },
  lg: { pill: 'h-6 min-w-6 px-1 text-sm', dot: 'size-3' },
};

/** Wrapper enabling a positioned badge over its content. Also supports the
 * legacy inline dot + label API used by the showcase. */
@Component({
  selector: 'ui-indicator',
  standalone: true,
  template: `
    <span data-slot="indicator" [attr.data-shape]="shape()" [class]="computedClass()">
      @if (label() || variant()) {
        <span class="relative inline-flex items-center gap-2">
          <span class="relative flex" [class]="dotSizeClass()">
            @if (ping()) {
              <span [class]="'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ' + colorClass()"></span>
            }
            <span [class]="'relative inline-flex rounded-full ' + dotSizeClass() + ' ' + colorClass()"></span>
          </span>
          <ng-content />
          @if (label()) {
            <span class="text-xs font-medium text-muted-foreground">{{ label() }}</span>
          }
        </span>
      } @else {
        <ng-content />
      }
    </span>
  `,
  host: { class: 'contents' },
})
export class IndicatorComponent {
  readonly shape = input<IndicatorShape>('rect');
  readonly class = input<string>('');
  // legacy inline API
  readonly variant = input<'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'info' | undefined>(undefined);
  readonly size = input<IndicatorSize>('default');
  readonly ping = input<boolean>(true);
  readonly label = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('group/indicator relative inline-flex w-fit shrink-0 align-middle', this.class()),
  );

  protected readonly dotSizeClass = computed(() => {
    const s = this.size();
    return s === 'sm' ? 'size-2' : s === 'lg' ? 'size-3' : 'size-2.5';
  });

  protected readonly colorClass = computed(() => {
    const v = this.variant() ?? 'success';
    if (v === 'success') return 'bg-success';
    if (v === 'warning') return 'bg-warning';
    if (v === 'destructive') return 'bg-destructive';
    if (v === 'info') return 'bg-info';
    if (v === 'secondary') return 'bg-muted-foreground';
    return 'bg-primary';
  });
}

/**
 * Positioned badge: count pill or dot with tone/size/effect. Legacy props
 * (`variant`, `ping`, `count`, `label`) are still accepted and mapped.
 */
@Component({
  selector: 'ui-indicator-badge',
  standalone: true,
  template: `
    <span
      data-slot="indicator-badge"
      [attr.data-position]="position()"
      [attr.data-tone]="resolvedTone()"
      [attr.data-size]="size()"
      [attr.data-variant]="isDot() ? 'dot' : 'pill'"
      [class]="badgeWrapperClass()"
    >
      @if (label()) {
        <span class="sr-only">{{ label() }}</span>
      }
      @if (visible()) {
        <span class="relative flex">
          @if (haloKind()) {
            <span
              data-slot="indicator-halo"
              aria-hidden="true"
              [class]="haloClass()"
            ></span>
          }
          <span data-slot="indicator-capsule" [class]="capsuleClass()">
            @if (!isDot()) {
              {{ display() }}<ng-content />
            }
          </span>
        </span>
      }
    </span>
  `,
  host: { class: 'contents' },
})
export class IndicatorBadgeComponent {
  // New API
  readonly count = input<number | undefined>(undefined);
  readonly max = input<number>(99);
  readonly dot = input<boolean>(false);
  readonly showZero = input<boolean>(false);
  readonly show = input<boolean>(true);
  readonly position = input<IndicatorPosition>('top-right');
  readonly tone = input<IndicatorTone | undefined>(undefined);
  readonly size = input<IndicatorSize>('default');
  readonly effect = input<IndicatorEffect>('none');
  readonly label = input<string | undefined>(undefined);
  readonly badgeClassName = input<string>('');
  readonly class = input<string>('');
  // Legacy
  readonly variant = input<'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'info' | undefined>(undefined);
  readonly ping = input<boolean | undefined>(undefined);

  protected readonly resolvedTone = computed<IndicatorTone>(() => {
    return this.tone() ?? this.variant() ?? 'destructive';
  });

  protected readonly isDot = computed(() => {
    const hasCount = typeof this.count() === 'number';
    return this.dot() || (this.label() ? false : !hasCount);
  });

  protected readonly visible = computed(() => {
    if (!this.show()) return false;
    if (this.dot()) return true;
    if (typeof this.count() === 'number') return this.count()! > 0 || this.showZero();
    return true;
  });

  protected readonly display = computed(() => {
    const c = this.count();
    if (typeof c !== 'number') return '';
    return c > this.max() ? `${this.max()}+` : String(c);
  });

  protected readonly haloKind = computed<IndicatorEffect | null>(() => {
    if (this.ping()) return 'pulse';
    const e = this.effect();
    return e === 'none' ? null : e;
  });

  protected readonly badgeWrapperClass = computed(() =>
    cn('pointer-events-none absolute z-10 flex', POSITION_CLASSES[this.position()], this.class()),
  );

  protected readonly capsuleClass = computed(() =>
    cn(
      'relative inline-flex items-center justify-center overflow-hidden leading-none font-semibold whitespace-nowrap tabular-nums ring-2 ring-background transition-colors duration-300 select-none',
      TONE[this.resolvedTone()].badge,
      this.isDot() ? SIZE[this.size()].dot : SIZE[this.size()].pill,
      this.badgeClassName(),
    ),
  );

  protected readonly haloClass = computed(() => {
    const kind = this.haloKind();
    const t = TONE[this.resolvedTone()];
    if (kind === 'pulse') return cn('absolute inset-0 rounded-full opacity-60 animate-ping', t.halo);
    if (kind === 'ping') return cn('absolute inset-0 rounded-full border-2 opacity-80 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]', t.ring);
    if (kind === 'spin') return cn('absolute -inset-1 rounded-full border-2 animate-spin border-b-transparent border-l-transparent', t.ring);
    return '';
  });
}
