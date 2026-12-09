import {
  Component,
  ElementRef,
  Injectable,
  OnDestroy,
  computed,
  inject,
  input,
} from '@angular/core';
import { cn } from '@/lib/utils';
import { buttonVariants, type ButtonVariants } from './button';

export type ConfettiPreset =
  | 'burst'
  | 'realistic'
  | 'side-cannons'
  | 'school-pride'
  | 'fireworks'
  | 'stars';

export type ConfettiShape = 'square' | 'circle' | 'star';

export interface ConfettiFireOptions {
  preset?: ConfettiPreset;
  from?: Element | null;
  origin?: { x: number; y: number };
  colors?: string[];
  duration?: number;
  particleCount?: number;
  spread?: number;
  startVelocity?: number;
  angle?: number;
  decay?: number;
  gravity?: number;
  scalar?: number;
  ticks?: number;
  shapes?: ConfettiShape[];
  emoji?: string;
  announcement?: string;
}

const DEFAULT_COLORS = [
  '--primary',
  '--chart-1',
  '--chart-2',
  '--chart-3',
  '--chart-4',
  '--chart-5',
];

const FALLBACK_COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

let colorCtx: CanvasRenderingContext2D | null = null;

function toHex(value: string): string | null {
  if (typeof document === 'undefined') return null;
  const raw = value.startsWith('--')
    ? getComputedStyle(document.documentElement).getPropertyValue(value).trim()
    : value;
  if (!raw) return null;
  colorCtx ??= document
    .createElement('canvas')
    .getContext('2d', { willReadFrequently: true });
  if (!colorCtx) return null;
  colorCtx.clearRect(0, 0, 1, 1);
  colorCtx.fillStyle = raw;
  colorCtx.fillRect(0, 0, 1, 1);
  const [r, g, b] = colorCtx.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

function resolveColors(colors: string[]): string[] {
  const resolved = colors.map(toHex).filter((c): c is string => c !== null);
  return resolved.length ? resolved : FALLBACK_COLORS;
}

function originOf(el: Element): { x: number; y: number } {
  const rect = el.getBoundingClientRect();
  return {
    x: (rect.left + rect.width / 2) / (window.innerWidth || 1),
    y: (rect.top + rect.height / 2) / (window.innerHeight || 1),
  };
}

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

interface CanvasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  shape: ConfettiShape;
  emoji?: string;
  tick: number;
  totalTicks: number;
  decay: number;
  gravity: number;
  scalar: number;
  wobble: number;
  wobbleSpeed: number;
  tiltAngle: number;
  tiltSin: number;
  tiltCos: number;
}

@Injectable({ providedIn: 'root' })
export class ConfettiService implements OnDestroy {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: CanvasParticle[] = [];
  private rafId: number | null = null;
  private timers = new Set<() => void>();

  private ensureCanvas(): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined' || typeof window === 'undefined') return null;
    if (!this.canvas) {
      const c = document.createElement('canvas');
      c.dataset['slot'] = 'confetti-canvas';
      c.setAttribute('aria-hidden', 'true');
      c.className = 'pointer-events-none fixed inset-0 z-100 size-full';
      document.body.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext('2d');
    }
    if (this.canvas) {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (this.canvas.width !== w * dpr || this.canvas.height !== h * dpr) {
        this.canvas.width = w * dpr;
        this.canvas.height = h * dpr;
        this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    return this.ctx;
  }

  private spawn(opts: {
    particleCount: number;
    angle: number;
    spread: number;
    startVelocity: number;
    decay: number;
    gravity: number;
    scalar: number;
    ticks: number;
    origin: { x: number; y: number };
    colors: string[];
    shapes: ConfettiShape[];
    emoji?: string;
  }): void {
    const ctx = this.ensureCanvas();
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const startX = opts.origin.x * w;
    const startY = opts.origin.y * h;
    const radAngle = (opts.angle * Math.PI) / 180;
    const radSpread = (opts.spread * Math.PI) / 180;

    for (let i = 0; i < opts.particleCount; i++) {
      const a = radAngle + (Math.random() - 0.5) * radSpread;
      const vel = opts.startVelocity * (0.5 + Math.random() * 0.6);
      this.particles.push({
        x: startX,
        y: startY,
        vx: Math.cos(a) * vel,
        vy: -Math.sin(a) * vel,
        color: opts.colors[i % opts.colors.length],
        shape: opts.shapes[i % opts.shapes.length],
        emoji: opts.emoji,
        tick: 0,
        totalTicks: opts.ticks,
        decay: opts.decay,
        gravity: opts.gravity,
        scalar: opts.scalar,
        wobble: Math.random() * 10,
        wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
        tiltAngle: Math.random() * Math.PI,
        tiltSin: 0,
        tiltCos: 0,
      });
    }
    this.startLoop();
  }

  private startLoop(): void {
    if (this.rafId !== null || typeof requestAnimationFrame === 'undefined') return;
    const step = () => {
      const ctx = this.ctx;
      const canvas = this.canvas;
      if (!ctx || !canvas) {
        this.rafId = null;
        return;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      this.particles = this.particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= p.decay;
        p.vy = p.vy * p.decay + p.gravity;
        p.wobble += p.wobbleSpeed;
        p.tiltAngle += 0.1;
        p.tiltSin = Math.sin(p.tiltAngle);
        p.tiltCos = Math.cos(p.tiltAngle);
        p.tick += 1;

        const progress = p.tick / p.totalTicks;
        if (progress >= 1) return false;

        const alpha = 1 - progress;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        const wx = p.x + 10 * Math.cos(p.wobble);
        const wy = p.y + 10 * Math.sin(p.wobble);

        if (p.emoji) {
          ctx.font = `${Math.round(14 * p.scalar)}px sans-serif`;
          ctx.fillText(p.emoji, wx, wy);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.ellipse(
            wx,
            wy,
            Math.max(1, 5 * p.scalar * Math.abs(p.tiltCos)),
            Math.max(1, 5 * p.scalar * Math.abs(p.tiltSin)),
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        } else if (p.shape === 'star') {
          this.drawStar(ctx, wx, wy, 5, 6 * p.scalar, 3 * p.scalar, p.tiltAngle);
        } else {
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx + 6 * p.scalar * p.tiltCos, wy + 6 * p.scalar * p.tiltSin);
          ctx.lineTo(
            wx + 6 * p.scalar * p.tiltCos + 4 * p.scalar,
            wy + 6 * p.scalar * p.tiltSin + 4 * p.scalar
          );
          ctx.lineTo(wx + 4 * p.scalar, wy + 4 * p.scalar);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        return true;
      });

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
        if (this.timers.size === 0) {
          this.cleanupCanvas();
        }
      }
    };
    this.rafId = requestAnimationFrame(step);
  }

  private drawStar(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    spikes: number,
    outerR: number,
    innerR: number,
    rot: number
  ): void {
    let angle = rot;
    const step = Math.PI / spikes;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      angle += step;
    }
    ctx.closePath();
    ctx.fill();
  }

  private schedule(cb: () => void, delay: number): void {
    const id = window.setTimeout(() => {
      this.timers.delete(cancel);
      cb();
    }, delay);
    const cancel = () => window.clearTimeout(id);
    this.timers.add(cancel);
  }

  private loop(duration: number, frame: () => void): void {
    const start = performance.now();
    let id = 0;
    const cancel = () => cancelAnimationFrame(id);
    const tick = (now: number) => {
      if (now - start >= duration) {
        this.timers.delete(cancel);
        return;
      }
      frame();
      id = requestAnimationFrame(tick);
    };
    this.timers.add(cancel);
    id = requestAnimationFrame(tick);
  }

  fire(options: ConfettiFireOptions = {}): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const {
      preset = 'burst',
      from,
      origin,
      colors: colorsOverride,
      duration,
      particleCount,
      spread,
      startVelocity,
      angle,
      decay,
      gravity,
      scalar,
      ticks,
      shapes,
      emoji,
    } = options;

    const palette = resolveColors(colorsOverride ?? DEFAULT_COLORS);
    const center = origin ?? (from ? originOf(from) : { x: 0.5, y: 0.6 });

    const shot = (s: Partial<Parameters<ConfettiService['spawn']>[0]>) => {
      this.spawn({
        particleCount: particleCount ?? s.particleCount ?? 50,
        angle: angle ?? s.angle ?? 90,
        spread: spread ?? s.spread ?? 45,
        startVelocity: startVelocity ?? s.startVelocity ?? 45,
        decay: decay ?? s.decay ?? 0.9,
        gravity: gravity ?? s.gravity ?? 0.35,
        scalar: scalar ?? s.scalar ?? 1,
        ticks: ticks ?? s.ticks ?? 120,
        origin: s.origin ?? center,
        colors: s.colors ?? palette,
        shapes: shapes ?? s.shapes ?? ['square', 'circle'],
        emoji,
      });
    };

    switch (preset) {
      case 'burst':
        shot({ particleCount: 90, spread: 70, startVelocity: 18, origin: center });
        break;
      case 'realistic': {
        const layers: [number, Partial<Parameters<ConfettiService['spawn']>[0]>][] = [
          [0.25, { spread: 26, startVelocity: 24 }],
          [0.2, { spread: 60, startVelocity: 18 }],
          [0.35, { spread: 100, decay: 0.91, scalar: 0.8, startVelocity: 16 }],
          [0.1, { spread: 120, startVelocity: 12, decay: 0.92, scalar: 1.2 }],
          [0.1, { spread: 120, startVelocity: 20 }],
        ];
        for (const [ratio, layer] of layers) {
          shot({ ...layer, particleCount: Math.floor(200 * ratio), origin: center });
        }
        break;
      }
      case 'side-cannons':
        this.loop(duration ?? 1600, () => {
          shot({ particleCount: 3, angle: 60, spread: 55, startVelocity: 24, origin: { x: 0, y: 0.55 } });
          shot({ particleCount: 3, angle: 120, spread: 55, startVelocity: 24, origin: { x: 1, y: 0.55 } });
        });
        break;
      case 'school-pride': {
        const half = Math.max(1, Math.ceil(palette.length / 2));
        const left = palette.slice(0, half);
        const right = palette.slice(half).length ? palette.slice(half) : left;
        this.loop(duration ?? 2200, () => {
          shot({ particleCount: 2, angle: 60, spread: 55, startVelocity: 22, origin: { x: 0, y: 0.7 }, colors: left });
          shot({ particleCount: 2, angle: 120, spread: 55, startVelocity: 22, origin: { x: 1, y: 0.7 }, colors: right });
        });
        break;
      }
      case 'fireworks': {
        const total = duration ?? 3000;
        const steps = Math.floor(total / 250);
        for (let s = 0; s < steps; s++) {
          this.schedule(() => {
            const count = Math.round(50 * (1 - s / steps)) + 10;
            const base = { particleCount: count, spread: 360, startVelocity: 14, ticks: 80 };
            shot({ ...base, origin: { x: randomInRange(0.1, 0.3), y: randomInRange(0.1, 0.4) } });
            shot({ ...base, origin: { x: randomInRange(0.7, 0.9), y: randomInRange(0.1, 0.4) } });
          }, s * 250);
        }
        break;
      }
      case 'stars': {
        const base = {
          spread: 360,
          ticks: 80,
          gravity: 0,
          decay: 0.94,
          startVelocity: 12,
          shapes: ['star'] as ConfettiShape[],
          origin: center,
        };
        [0, 120, 240].forEach((d) =>
          this.schedule(() => {
            shot({ ...base, particleCount: 30, scalar: 1.2 });
            shot({ ...base, particleCount: 10, scalar: 0.75, shapes: ['circle'] });
          }, d)
        );
        break;
      }
    }
  }

  reset(): void {
    this.timers.forEach((c) => c());
    this.timers.clear();
    this.particles = [];
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.cleanupCanvas();
  }

  private cleanupCanvas(): void {
    this.canvas?.remove();
    this.canvas = null;
    this.ctx = null;
  }

  ngOnDestroy(): void {
    this.reset();
  }
}

@Component({
  selector: 'ui-confetti-cannon, button[uiConfettiTrigger], ui-confetti-trigger',
  standalone: true,
  template: `<ng-content>Celebrate</ng-content>`,
  host: {
    'data-slot': 'confetti-trigger',
    type: 'button',
    '[class]': 'computedClass()',
    '(click)': 'fire()',
  },
})
export class ConfettiCannonComponent {
  private readonly service = inject(ConfettiService);
  private readonly elRef = inject(ElementRef<HTMLElement>);

  readonly preset = input<ConfettiPreset>('burst');
  readonly colors = input<string[] | undefined>(undefined);
  readonly duration = input<number | undefined>(undefined);
  readonly particleCount = input<number | undefined>(undefined);
  readonly spread = input<number | undefined>(undefined);
  readonly startVelocity = input<number | undefined>(undefined);
  readonly angle = input<number | undefined>(undefined);
  readonly decay = input<number | undefined>(undefined);
  readonly gravity = input<number | undefined>(undefined);
  readonly scalar = input<number | undefined>(undefined);
  readonly ticks = input<number | undefined>(undefined);
  readonly shapes = input<ConfettiShape[] | undefined>(undefined);
  readonly emoji = input<string | undefined>(undefined);
  readonly confetti = input<ConfettiFireOptions | undefined>(undefined);

  readonly variant = input<ButtonVariants['variant']>('default');
  readonly size = input<ButtonVariants['size']>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.class())
  );

  fire(): void {
    this.service.fire({
      preset: this.preset(),
      from: this.elRef.nativeElement,
      colors: this.colors(),
      duration: this.duration(),
      particleCount: this.particleCount(),
      spread: this.spread(),
      startVelocity: this.startVelocity(),
      angle: this.angle(),
      decay: this.decay(),
      gravity: this.gravity(),
      scalar: this.scalar(),
      ticks: this.ticks(),
      shapes: this.shapes(),
      emoji: this.emoji(),
      ...this.confetti(),
    });
  }
}

export { ConfettiCannonComponent as ConfettiTriggerComponent };
