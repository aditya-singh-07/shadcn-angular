import {
  Component,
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
}

export const IMAGE_POPUP_CTX = new InjectionToken<ImagePopupCtx>('IMAGE_POPUP_CTX');

@Component({
  selector: 'ui-image-popup',
  standalone: true,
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
      }),
      deps: [forwardRef(() => ImagePopupComponent)],
    },
  ],
  template: `
    @if (images().length > 0) {
      <ng-content />
    } @else {
      <button
        type="button"
        (click)="open.set(true)"
        [class]="triggerClass()"
        aria-label="Preview image"
      >
        <ng-content />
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
    class: 'inline-block',
  },
})
export class ImagePopupComponent implements OnDestroy {
  @ViewChild('legacyPopupTpl', { static: true }) legacyPopupTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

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
export class ImagePopupTriggerComponent {
  protected readonly ctx = inject(IMAGE_POPUP_CTX);
  readonly index = input<number>(0);
  readonly class = input<string>('');
  readonly imageClass = input<string>('');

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

@Component({
  selector: 'ui-image-popup-content',
  standalone: true,
  template: `
    <ng-template #contentTpl>
      <div
        data-slot="image-popup-content"
        class="relative flex size-full items-center justify-center px-4 pt-16 pb-20 sm:px-20 sm:py-16"
        (click)="onOuterClick($event)"
      >
        <button
          type="button"
          (click)="ctx.close()"
          aria-label="Close image"
          [class]="closeBtnClass()"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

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
          <div class="overflow-hidden rounded-xl bg-muted shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200">
            <img
              [src]="img.src"
              [alt]="img.alt"
              draggable="false"
              class="max-h-[82vh] max-w-[90vw] object-cover select-none"
            />
          </div>
          @if (img.caption) {
            <div class="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-black/60 px-3 py-1.5 text-sm text-white backdrop-blur-sm">
              {{ img.caption }}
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
  protected readonly ctx = inject(IMAGE_POPUP_CTX);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly class = input<string>('');

  protected readonly activeImage = computed(() => this.ctx.images()[this.ctx.index()]);

  protected readonly closeBtnClass = () =>
    cn(buttonVariants({ variant: 'secondary', size: 'icon-lg' }), 'fixed top-4 right-4 z-50 rounded-full shadow-sm');

  protected readonly prevBtnClass = () =>
    cn(
      buttonVariants({ variant: 'secondary', size: 'icon-lg' }),
      'fixed bottom-5 left-4 z-50 rounded-full shadow-sm disabled:pointer-events-none disabled:opacity-40 sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2'
    );

  protected readonly nextBtnClass = () =>
    cn(
      buttonVariants({ variant: 'secondary', size: 'icon-lg' }),
      'fixed right-4 bottom-5 z-50 rounded-full shadow-sm disabled:pointer-events-none disabled:opacity-40 sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2'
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
      backdropClass: ['fixed', 'inset-0', 'bg-background/70', 'backdrop-blur-xl', 'animate-in', 'fade-in-0', 'duration-200'],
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
    this.overlayRef.attach(new TemplatePortal(this.contentTpl, this.vcr));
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
