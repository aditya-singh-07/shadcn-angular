import {
  Component,
  ElementRef,
  InjectionToken,
  ViewChild,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';
import { buttonVariants, type ButtonVariants } from './button';

export interface ImageCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type ImageCropperHandlePosition =
  | 'nw'
  | 'n'
  | 'ne'
  | 'e'
  | 'se'
  | 's'
  | 'sw'
  | 'w';

export const imageCropperHandlePositions: readonly ImageCropperHandlePosition[] = [
  'nw',
  'n',
  'ne',
  'e',
  'se',
  's',
  'sw',
  'w',
] as const;

interface ImageCropperCtx {
  src: () => string;
  mode: () => 'box' | 'frame';
  shape: () => 'rect' | 'circle';
  disabled: () => boolean;
  loading: () => boolean;
  dragging: () => boolean;
  zoom: () => number;
  rotation: () => number;
  flipX: () => boolean;
  flipY: () => boolean;
  box: () => { x: number; y: number; w: number; h: number }; // percentages 0..100
  setZoom: (z: number) => void;
  rotateBy: (deg: number) => void;
  toggleFlip: (dir: 'horizontal' | 'vertical') => void;
  setDragging: (d: boolean) => void;
  updateBox: (next: { x: number; y: number; w: number; h: number }) => void;
  onImageLoad: (naturalW: number, naturalH: number) => void;
}

export const IMAGE_CROPPER_CTX = new InjectionToken<ImageCropperCtx>('IMAGE_CROPPER_CTX');

@Component({
  selector: 'ui-image-cropper',
  standalone: true,
  providers: [
    {
      provide: IMAGE_CROPPER_CTX,
      useFactory: (self: ImageCropperComponent): ImageCropperCtx => ({
        src: () => self.src(),
        mode: () => self.mode(),
        shape: () => self.shape(),
        disabled: () => self.disabled(),
        loading: () => self.loading(),
        dragging: () => self.dragging(),
        zoom: () => self.zoom(),
        rotation: () => self.rotation(),
        flipX: () => self.flipX(),
        flipY: () => self.flipY(),
        box: () => self.box(),
        setZoom: (z) => self.zoom.set(z),
        rotateBy: (deg) => self.rotation.update((r) => (r + deg) % 360),
        toggleFlip: (dir) => {
          if (dir === 'horizontal') self.flipX.update((v) => !v);
          else self.flipY.update((v) => !v);
        },
        setDragging: (d) => self.dragging.set(d),
        updateBox: (next) => self.setBox(next),
        onImageLoad: (w, h) => self.handleImageLoad(w, h),
      }),
      deps: [forwardRef(() => ImageCropperComponent)],
    },
  ],
  template: `
    <div
      data-slot="image-cropper"
      [attr.data-disabled]="disabled() ? '' : null"
      [class]="computedClass()"
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ImageCropperComponent {
  readonly src = input<string>('');
  readonly mode = input<'box' | 'frame'>('box');
  readonly shape = input<'rect' | 'circle'>('rect');
  readonly disabled = input<boolean>(false);
  readonly zoom = model<number>(1);
  readonly rotation = model<number>(0);
  readonly flipX = model<boolean>(false);
  readonly flipY = model<boolean>(false);
  readonly class = input<string>('');
  readonly cropChange = output<ImageCrop>();

  readonly loading = signal<boolean>(true);
  readonly dragging = signal<boolean>(false);
  readonly box = signal<{ x: number; y: number; w: number; h: number }>({
    x: 15,
    y: 15,
    w: 70,
    h: 70,
  });
  private naturalSize = { w: 1200, h: 800 };

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-3 data-disabled:opacity-60', this.class())
  );

  constructor() {
    effect(
      () => {
        if (!this.src()) {
          this.loading.set(false);
        } else {
          this.loading.set(true);
        }
      },
      { allowSignalWrites: true }
    );
  }

  handleImageLoad(naturalW: number, naturalH: number): void {
    this.naturalSize = { w: naturalW || 1200, h: naturalH || 800 };
    this.loading.set(false);
    this.emitCrop();
  }

  setBox(next: { x: number; y: number; w: number; h: number }): void {
    const w = Math.max(10, Math.min(100, next.w));
    const h = Math.max(10, Math.min(100, next.h));
    const x = Math.max(0, Math.min(100 - w, next.x));
    const y = Math.max(0, Math.min(100 - h, next.y));
    this.box.set({ x, y, w, h });
    this.emitCrop();
  }

  private emitCrop(): void {
    const b = this.box();
    const nw = this.naturalSize.w;
    const nh = this.naturalSize.h;
    this.cropChange.emit({
      x: (b.x / 100) * nw,
      y: (b.y / 100) * nh,
      width: (b.w / 100) * nw,
      height: (b.h / 100) * nh,
    });
  }
}

@Component({
  selector: 'ui-image-cropper-viewport',
  standalone: true,
  template: `
    <div
      data-slot="image-cropper-viewport"
      [attr.data-mode]="ctx.mode()"
      [attr.data-disabled]="ctx.disabled() ? '' : null"
      [attr.data-loading]="ctx.loading() ? '' : null"
      [attr.data-dragging]="ctx.dragging() ? '' : null"
      [class]="computedClass()"
    >
      <div data-slot="image-cropper-viewport-inner" class="relative size-full">
        <ng-content />
      </div>
    </div>
  `,
  host: { class: 'contents' },
})
export class ImageCropperViewportComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'bg-muted relative w-full touch-none overflow-hidden rounded-lg border p-2 select-none',
      'data-[mode=box]:aspect-[var(--image-cropper-aspect-ratio,4/3)] data-[mode=frame]:aspect-square',
      'data-disabled:cursor-default! data-[mode=frame]:cursor-grab data-[mode=frame]:data-dragging:cursor-grabbing',
      'data-loading:animate-pulse',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-image-cropper-image',
  standalone: true,
  template: `
    @if (ctx.src()) {
      <img
        [src]="ctx.src()"
        [alt]="alt()"
        crossorigin="anonymous"
        draggable="false"
        [attr.data-loading]="ctx.loading() ? '' : null"
        (load)="onLoad($event)"
        [class]="computedClass()"
        [style.transform]="transformStyle()"
      />
    }
  `,
  host: { class: 'contents' },
})
export class ImageCropperImageComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly alt = input<string>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('size-full object-cover select-none data-loading:opacity-0 transition-transform duration-100', this.class())
  );

  protected readonly transformStyle = computed(() => {
    const sx = (this.ctx.flipX() ? -1 : 1) * this.ctx.zoom();
    const sy = (this.ctx.flipY() ? -1 : 1) * this.ctx.zoom();
    return `rotate(${this.ctx.rotation()}deg) scale(${sx}, ${sy})`;
  });

  onLoad(ev: Event): void {
    const img = ev.target as HTMLImageElement;
    this.ctx.onImageLoad(img.naturalWidth, img.naturalHeight);
  }
}

@Component({
  selector: 'ui-image-cropper-selection',
  standalone: true,
  template: `
    <div
      #selEl
      tabindex="0"
      data-slot="image-cropper-selection"
      [attr.data-mode]="ctx.mode()"
      [attr.data-shape]="ctx.shape()"
      [attr.data-disabled]="ctx.disabled() ? '' : null"
      [class]="computedClass()"
      [style.left.%]="ctx.box().x"
      [style.top.%]="ctx.box().y"
      [style.width.%]="ctx.box().w"
      [style.height.%]="ctx.box().h"
      (pointerdown)="startMove($event)"
    >
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class ImageCropperSelectionComponent {
  @ViewChild('selEl', { static: true }) selEl!: ElementRef<HTMLElement>;
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'absolute border border-white/90 shadow-[0_0_0_9999px_rgb(0_0_0/0.55)] outline-none',
      'focus-visible:ring-ring/60 transition-[box-shadow] focus-visible:ring-[3px]',
      'data-[mode=box]:cursor-move data-[mode=frame]:pointer-events-none data-[shape=circle]:rounded-full',
      'data-disabled:cursor-default',
      this.class()
    )
  );

  startMove(ev: PointerEvent): void {
    if (this.ctx.disabled() || this.ctx.mode() !== 'box') return;
    ev.preventDefault();
    ev.stopPropagation();
    const container = this.selEl.nativeElement.closest('[data-slot="image-cropper-viewport-inner"]');
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const startX = ev.clientX;
    const startY = ev.clientY;
    const startBox = { ...this.ctx.box() };
    this.ctx.setDragging(true);

    const onMove = (e: PointerEvent) => {
      const dx = ((e.clientX - startX) / rect.width) * 100;
      const dy = ((e.clientY - startY) / rect.height) * 100;
      this.ctx.updateBox({
        ...startBox,
        x: startBox.x + dx,
        y: startBox.y + dy,
      });
    };
    const onUp = () => {
      this.ctx.setDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
}

@Component({
  selector: 'ui-image-cropper-grid',
  standalone: true,
  template: `
    <div
      data-slot="image-cropper-grid"
      [attr.data-dragging]="ctx.dragging() ? '' : null"
      [attr.data-shape]="ctx.shape()"
      [class]="computedClass()"
    ></div>
  `,
  host: { class: 'contents' },
})
export class ImageCropperGridComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-200 data-dragging:opacity-100 data-[shape=circle]:rounded-full',
      'before:absolute before:inset-y-0 before:left-1/3 before:w-1/3 before:border-x before:border-white/50',
      'after:absolute after:inset-x-0 after:top-1/3 after:h-1/3 after:border-y after:border-white/50',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-image-cropper-handle',
  standalone: true,
  template: `
    <div
      #handleEl
      tabindex="0"
      role="slider"
      data-slot="image-cropper-handle"
      [attr.data-position]="position()"
      [attr.data-disabled]="ctx.disabled() ? '' : null"
      [attr.data-loading]="ctx.loading() ? '' : null"
      [class]="computedClass()"
      [style.left.%]="posCoords().x"
      [style.top.%]="posCoords().y"
      (pointerdown)="startResize($event)"
    ></div>
  `,
  host: { class: 'contents' },
})
export class ImageCropperHandleComponent {
  @ViewChild('handleEl', { static: true }) handleEl!: ElementRef<HTMLElement>;
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly position = input.required<ImageCropperHandlePosition>();
  readonly class = input<string>('');

  protected readonly posCoords = computed(() => {
    const b = this.ctx.box();
    const p = this.position();
    const x = p.includes('w') ? b.x : p.includes('e') ? b.x + b.w : b.x + b.w / 2;
    const y = p.includes('n') ? b.y : p.includes('s') ? b.y + b.h : b.y + b.h / 2;
    return { x, y };
  });

  protected readonly computedClass = computed(() =>
    cn(
      'border-primary bg-background absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-sm outline-none',
      'focus-visible:ring-ring/60 transition-[box-shadow] focus-visible:ring-[3px]',
      'after:absolute after:-inset-2',
      'data-[position=ne]:size-3.5 data-[position=nw]:size-3.5 data-[position=se]:size-3.5 data-[position=sw]:size-3.5',
      'data-[position=n]:h-2 data-[position=n]:w-5 data-[position=s]:h-2 data-[position=s]:w-5',
      'data-[position=e]:h-5 data-[position=e]:w-2 data-[position=w]:h-5 data-[position=w]:w-2',
      'data-[position=n]:cursor-ns-resize data-[position=s]:cursor-ns-resize',
      'data-[position=e]:cursor-ew-resize data-[position=w]:cursor-ew-resize',
      'data-[position=ne]:cursor-nesw-resize data-[position=sw]:cursor-nesw-resize',
      'data-[position=nw]:cursor-nwse-resize data-[position=se]:cursor-nwse-resize',
      'data-disabled:cursor-default! data-loading:hidden',
      this.class()
    )
  );

  startResize(ev: PointerEvent): void {
    if (this.ctx.disabled()) return;
    ev.preventDefault();
    ev.stopPropagation();
    const container = this.handleEl.nativeElement.closest('[data-slot="image-cropper-viewport-inner"]');
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const startX = ev.clientX;
    const startY = ev.clientY;
    const startBox = { ...this.ctx.box() };
    const pos = this.position();
    this.ctx.setDragging(true);

    const onMove = (e: PointerEvent) => {
      const dx = ((e.clientX - startX) / rect.width) * 100;
      const dy = ((e.clientY - startY) / rect.height) * 100;
      let { x, y, w, h } = startBox;
      if (pos.includes('w')) {
        const nextX = Math.max(0, Math.min(startBox.x + startBox.w - 10, startBox.x + dx));
        w = startBox.w + (startBox.x - nextX);
        x = nextX;
      }
      if (pos.includes('e')) {
        w = Math.max(10, Math.min(100 - x, startBox.w + dx));
      }
      if (pos.includes('n')) {
        const nextY = Math.max(0, Math.min(startBox.y + startBox.h - 10, startBox.y + dy));
        h = startBox.h + (startBox.y - nextY);
        y = nextY;
      }
      if (pos.includes('s')) {
        h = Math.max(10, Math.min(100 - y, startBox.h + dy));
      }
      this.ctx.updateBox({ x, y, w, h });
    };
    const onUp = () => {
      this.ctx.setDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
}

@Component({
  selector: 'ui-image-cropper-handles',
  standalone: true,
  imports: [ImageCropperHandleComponent],
  template: `
    @for (pos of positions(); track pos) {
      <ui-image-cropper-handle [position]="pos" [class]="class()" />
    }
  `,
  host: { class: 'contents' },
})
export class ImageCropperHandlesComponent {
  readonly positions = input<readonly ImageCropperHandlePosition[]>(imageCropperHandlePositions);
  readonly class = input<string>('');
}

@Component({
  selector: 'ui-image-cropper-zoom',
  standalone: true,
  template: `
    <input
      type="range"
      min="1"
      max="3"
      step="0.05"
      [value]="ctx.zoom()"
      [disabled]="ctx.disabled()"
      (input)="ctx.setZoom(+$any($event.target).value)"
      aria-label="Zoom"
      [class]="computedClass()"
    />
  `,
  host: { class: 'contents' },
})
export class ImageCropperZoomComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('accent-primary h-1.5 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50', this.class())
  );
}

@Component({
  selector: 'ui-image-cropper-rotate',
  standalone: true,
  template: `
    <button
      type="button"
      [disabled]="ctx.disabled()"
      (click)="ctx.rotateBy(90)"
      aria-label="Rotate"
      [class]="computedClass()"
    >
      <ng-content>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
      </ng-content>
    </button>
  `,
  host: { class: 'contents' },
})
export class ImageCropperRotateComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly variant = input<ButtonVariants['variant']>('outline');
  readonly size = input<ButtonVariants['size']>('icon');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.class())
  );
}

@Component({
  selector: 'ui-image-cropper-flip',
  standalone: true,
  template: `
    <button
      type="button"
      [disabled]="ctx.disabled()"
      (click)="ctx.toggleFlip(direction())"
      [attr.aria-label]="direction() === 'vertical' ? 'Flip vertically' : 'Flip horizontally'"
      [class]="computedClass()"
    >
      <ng-content>
        @if (direction() === 'vertical') {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m3 7 5 5-5 5V7"/><path d="m21 7-5 5 5 5V7"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/></svg>
        } @else {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m3 7 5 5-5 5V7"/><path d="m21 7-5 5 5 5V7"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/></svg>
        }
      </ng-content>
    </button>
  `,
  host: { class: 'contents' },
})
export class ImageCropperFlipComponent {
  protected readonly ctx = inject(IMAGE_CROPPER_CTX);
  readonly direction = input<'horizontal' | 'vertical'>('horizontal');
  readonly variant = input<ButtonVariants['variant']>('outline');
  readonly size = input<ButtonVariants['size']>('icon');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.class())
  );
}
