import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  InjectionToken,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';
import { buttonVariants } from './button';

export interface ImagePopupImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

interface ImagePopupCtx {
  images: () => ImagePopupImage[];
  index: () => number;
  open: () => boolean;
  openAt: (i: number) => void;
  close: () => void;
  prev: () => void;
  next: () => void;
  registerTrigger: (index: number, el: HTMLElement | null) => void;
  getTrigger: (index: number) => HTMLElement | undefined;
}

export const IMAGE_POPUP_CTX = new InjectionToken<ImagePopupCtx>('IMAGE_POPUP_CTX');

@Component({
  selector: 'ui-image-popup',
  standalone: true,
  imports: [NgTemplateOutlet],
  providers: [
    {
      provide: IMAGE_POPUP_CTX,
      useFactory: (self: ImagePopupComponent): ImagePopupCtx => ({
        images: () => self.resolvedImages(),
        index: () => self.index(),
        open: () => self.open(),
        openAt: (i: number) => {
          self.index.set(i);
          self.open.set(true);
        },
        close: () => self.open.set(false),
        prev: () => self.prev(),
        next: () => self.next(),
        registerTrigger: (i: number, el: HTMLElement | null) => {
          if (el) self.triggers.set(i, el);
          else self.triggers.delete(i);
        },
        getTrigger: (i: number) => self.triggers.get(i),
      }),
      deps: [forwardRef(() => ImagePopupComponent)],
    },
  ],
  template: `
    <ng-template #projectedContent>
      <ng-content />
    </ng-template>
    @if (images().length > 0) {
      <ng-container [ngTemplateOutlet]="projectedContent" />
    } @else {
      <button
        type="button"
        (click)="open.set(true)"
        [class]="triggerClass()"
        aria-label="Preview image"
      >
        <ng-container [ngTemplateOutlet]="projectedContent" />
      </button>
    }

    <ng-template #legacyPopupTpl>
      <div
        data-slot="image-popup-content"
        class="relative flex size-full items-center justify-center p-4 sm:p-16"
        (click)="onBackdropTap($event)"
      >
        <button
          type="button"
          (click)="open.set(false)"
          aria-label="Close image"
          [class]="closeBtnClass()"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <div class="overflow-hidden rounded-xl bg-muted shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200">
          @if (src()) {
            <img [src]="src()" [alt]="alt()" class="max-h-[82vh] max-w-[90vw] object-contain select-none" />
          } @else {
            <div class="flex h-64 w-80 items-center justify-center text-sm text-muted-foreground">
              {{ alt() || 'Image Preview' }}
            </div>
          }
        </div>
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'image-popup',
    '[class]': 'images().length > 0 ? "contents" : "inline-block"',
  },
})
export class ImagePopupComponent implements OnDestroy {
  @ViewChild('legacyPopupTpl', { static: true }) legacyPopupTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;
  readonly triggers = new Map<number, HTMLElement>();

  readonly images = input<ImagePopupImage[]>([]);
  readonly src = input<string>('');
  readonly alt = input<string>('');
  readonly open = model<boolean>(false);
  readonly index = model<number>(0);
  readonly class = input<string>('');

  readonly resolvedImages = computed<ImagePopupImage[]>(() => {
    const imgs = this.images();
    if (imgs.length > 0) return imgs;
    if (this.src()) return [{ src: this.src(), alt: this.alt() }];
    return [];
  });

  protected readonly triggerClass = computed(() =>
    cn(
      'group/trigger relative block overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50 cursor-zoom-in',
      this.class()
    )
  );

  protected readonly closeBtnClass = () =>
    cn(buttonVariants({ variant: 'secondary', size: 'icon-lg' }), 'fixed top-4 right-4 z-50 rounded-full shadow-sm');

  constructor() {
    effect(() => {
      if (this.images().length > 0) return;
      if (this.open()) this.attach();
      else this.detach();
    });
  }

  prev(): void {
    const len = this.resolvedImages().length;
    if (len <= 1) return;
    this.index.update((i) => Math.max(0, i - 1));
  }

  next(): void {
    const len = this.resolvedImages().length;
    if (len <= 1) return;
    this.index.update((i) => Math.min(len - 1, i + 1));
  }

  onBackdropTap(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget) {
      this.open.set(false);
    }
  }

  private attach(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-background/70', 'backdrop-blur-xl', 'animate-in', 'fade-in-0', 'duration-200'],
      width: '100vw',
      height: '100vh',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });
    this.overlayRef.attach(new TemplatePortal(this.legacyPopupTpl, this.vcr));
  }

  private detach(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    this.detach();
  }
}

@Component({
  selector: 'ui-image-popup-trigger',
  standalone: true,
  template: `
    <button
      #triggerBtn
      type="button"
      data-slot="image-popup-trigger"
      [attr.aria-label]="'View ' + (currentImage()?.alt ?? 'image')"
      (click)="ctx.openAt(index())"
      [class]="computedClass()"
    >
      @if (currentImage(); as img) {
        <img
          [src]="img.src"
          alt=""
          [attr.width]="img.width ?? null"
          [attr.height]="img.height ?? null"
          draggable="false"
          [class]="imgClass()"
        />
      }
      <ng-content />
    </button>
  `,
  host: { class: 'contents' },
})
export class ImagePopupTriggerComponent implements OnDestroy {
  protected readonly ctx = inject(IMAGE_POPUP_CTX);
  private readonly triggerBtn = viewChild<ElementRef<HTMLButtonElement>>('triggerBtn');
  readonly index = input<number>(0);
  readonly class = input<string>('');
  readonly imageClass = input<string>('');

  constructor() {
    effect(() => {
      const btn = this.triggerBtn()?.nativeElement ?? null;
      this.ctx.registerTrigger(this.index(), btn);
    });
  }

  ngOnDestroy(): void {
    this.ctx.registerTrigger(this.index(), null);
  }

  protected readonly currentImage = computed<ImagePopupImage | undefined>(
    () => this.ctx.images()[this.index()]
  );

  protected readonly computedClass = computed(() =>
    cn(
      'group/trigger relative block overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50 cursor-zoom-in',
      this.class()
    )
  );

  protected readonly imgClass = computed(() =>
    cn(
      'size-full object-cover transition-opacity duration-300 group-hover/trigger:opacity-85 motion-reduce:transition-none',
      this.imageClass()
    )
  );
}

function computeZoomPose(frame: HTMLElement, trigger: HTMLElement | undefined) {
  const stage = frame.parentElement;
  const box = stage?.getBoundingClientRect();
  const left = (box?.left ?? 0) + frame.offsetLeft;
  const top = (box?.top ?? 0) + frame.offsetTop;
  const width = frame.offsetWidth;
  const height = frame.offsetHeight;
  const target = trigger?.getBoundingClientRect();
  const visible =
    !!target &&
    target.width > 0 &&
    target.bottom > 0 &&
    target.right > 0 &&
    target.top < window.innerHeight &&
    target.left < window.innerWidth;

  let x = 0;
  let y = 0;
  let scale = 0.92;
  let insetX = 0;
  let insetY = 0;
  let radius = 0;

  if (visible && trigger && width > 0 && height > 0) {
    scale = Math.max(target.width / width, target.height / height);
    x = target.left + target.width / 2 - (width * scale) / 2 - left;
    y = target.top + target.height / 2 - (height * scale) / 2 - top;
    insetX = Math.max(0, (width - target.width / scale) / 2);
    insetY = Math.max(0, (height - target.height / scale) / 2);
    radius = parseFloat(getComputedStyle(trigger).borderTopLeftRadius) / scale || 0;
  } else {
    x = (width * (1 - scale)) / 2;
    y = (height * (1 - scale)) / 2;
  }

  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${insetY}px ${insetX}px round ${radius}px)`,
    opacity: visible ? 1 : 0,
  };
}

@Component({
  selector: 'ui-image-popup-content',
  standalone: true,
  template: `
    <ng-template #contentTpl>
      <div
        data-slot="image-popup-content"
        style="position: fixed; inset: 0; width: 100%; height: 100%;"
        [class]="contentClass()"
      >
        <div
          style="container-type: size; width: 100%; height: 100%;"
          class="relative flex size-full items-center justify-center px-4 pt-16 pb-20 sm:px-20 sm:py-16"
          (click)="onOuterClick($event)"
        >
          @if (activeImage(); as img) {
            <div
              #frameEl
              [style.--ratio]="img.width && img.height ? img.width / img.height : 1.5"
              style="aspect-ratio: var(--ratio); width: min(100cqw, calc(100cqh * var(--ratio)))"
              class="origin-top-left overflow-hidden rounded-xl bg-muted shadow-2xl"
            >
              <img
                [src]="img.src"
                [alt]="img.alt"
                [attr.width]="img.width ?? null"
                [attr.height]="img.height ?? null"
                draggable="false"
                class="size-full object-cover select-none"
              />
            </div>
          }
        </div>

        <div class="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:px-6 animate-in fade-in-0 duration-300">
          @if (ctx.images().length > 1) {
            <span class="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground tabular-nums shadow-sm">
              {{ ctx.index() + 1 }} / {{ ctx.images().length }}
            </span>
          } @else {
            <span></span>
          }
          <button
            type="button"
            (click)="ctx.close()"
            aria-label="Close"
            [class]="closeBtnClass()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        @if (ctx.images().length > 1) {
          <button
            type="button"
            (click)="ctx.prev()"
            [disabled]="ctx.index() <= 0"
            aria-label="Previous image"
            [class]="prevBtnClass()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            (click)="ctx.next()"
            [disabled]="ctx.index() >= ctx.images().length - 1"
            aria-label="Next image"
            [class]="nextBtnClass()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        }

        @if (activeImage(); as img) {
          @if (img.caption; as caption) {
            <div class="pointer-events-none absolute inset-x-16 bottom-5 flex min-h-9 items-center justify-center text-center text-sm text-muted-foreground sm:inset-x-24 sm:bottom-6 animate-in fade-in-0 duration-300">
              <p class="line-clamp-2 text-balance">{{ caption }}</p>
            </div>
          }
        }
      </div>
    </ng-template>
  `,
  host: { class: 'contents' },
})
export class ImagePopupContentComponent implements OnDestroy {
  @ViewChild('contentTpl', { static: true }) contentTpl!: TemplateRef<unknown>;
  @ViewChild('frameEl') frameEl?: ElementRef<HTMLElement>;
  protected readonly ctx = inject(IMAGE_POPUP_CTX);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly class = input<string>('');

  protected readonly activeImage = computed(() => this.ctx.images()[this.ctx.index()]);

  protected readonly contentClass = computed(() =>
    cn(
      'group/popup fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-foreground outline-none',
      this.class()
    )
  );

  protected readonly closeBtnClass = () =>
    cn(buttonVariants({ variant: 'secondary', size: 'icon-lg' }), 'pointer-events-auto rounded-full shadow-sm');

  protected readonly prevBtnClass = () =>
    cn(
      buttonVariants({ variant: 'secondary', size: 'icon-lg' }),
      'absolute bottom-5 left-4 rounded-full shadow-sm transition-[opacity,translate] disabled:pointer-events-none disabled:opacity-40 sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2'
    );

  protected readonly nextBtnClass = () =>
    cn(
      buttonVariants({ variant: 'secondary', size: 'icon-lg' }),
      'absolute right-4 bottom-5 rounded-full shadow-sm transition-[opacity,translate] disabled:pointer-events-none disabled:opacity-40 sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2'
    );

  constructor() {
    effect(() => {
      if (this.ctx.open()) this.attach();
      else this.detach();
    });
  }

  onOuterClick(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget) {
      this.ctx.close();
    }
  }

  private attach(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-background/70', 'backdrop-blur-xl', 'animate-in', 'fade-in-0', 'duration-300'],
      panelClass: ['!max-w-none', '!max-h-none'],
      width: '100vw',
      height: '100vh',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.ctx.close());
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.ctx.close();
      else if (ev.key === 'ArrowLeft') this.ctx.prev();
      else if (ev.key === 'ArrowRight') this.ctx.next();
    });
    const viewRef = this.overlayRef.attach(new TemplatePortal(this.contentTpl, this.vcr));
    viewRef.detectChanges();

    requestAnimationFrame(() => {
      const frame = this.frameEl?.nativeElement;
      if (!frame || typeof frame.animate !== 'function') return;
      const trigger = this.ctx.getTrigger(this.ctx.index());
      const from = computeZoomPose(frame, trigger);
      frame.animate(
        [
          {
            transform: from.transform,
            clipPath: from.clipPath,
            opacity: from.opacity,
          },
          {
            transform: 'translate(0px, 0px) scale(1)',
            clipPath: 'inset(0px 0px round 0px)',
            opacity: 1,
          },
        ],
        {
          duration: 400,
          easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        }
      );
    });
  }

  private detach(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    this.detach();
  }
}
