import {
  Component,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  model,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-image-popup',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="open.set(true)"
      [class]="triggerClass()"
      aria-label="Preview image"
    >
      <ng-content />
    </button>

    <ng-template #popupTpl>
      <div
        data-slot="image-popup-content"
        class="relative max-w-[90vw] max-h-[85vh] overflow-hidden rounded-xl bg-popover p-2 shadow-2xl ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-150"
      >
        <button
          type="button"
          (click)="open.set(false)"
          aria-label="Close preview"
          class="absolute top-3 right-3 z-10 inline-flex size-7 items-center justify-center rounded-full bg-background/80 text-foreground hover:bg-background cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        @if (src()) {
          <img [src]="src()" [alt]="alt()" class="max-h-[80vh] rounded-lg object-contain" />
        } @else {
          <div class="flex h-64 w-80 items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
            {{ alt() || 'Image Preview' }}
          </div>
        }
      </div>
    </ng-template>
  `,
  host: {
    class: 'inline-block',
  },
})
export class ImagePopupComponent implements OnDestroy {
  @ViewChild('popupTpl', { static: true }) popupTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly src = input<string>('');
  readonly alt = input<string>('');
  readonly open = model<boolean>(false);
  readonly class = input<string>('');

  protected readonly triggerClass = computed(() =>
    cn('overflow-hidden rounded-lg border transition-opacity hover:opacity-90 cursor-zoom-in', this.class())
  );

  constructor() {
    effect(() => {
      if (this.open()) this.attach();
      else this.detach();
    });
  }

  private attach(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-black/40', 'backdrop-blur-xs', 'animate-in', 'fade-in-0', 'duration-150'],
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });
    this.overlayRef.attach(new TemplatePortal(this.popupTpl, this.vcr));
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
