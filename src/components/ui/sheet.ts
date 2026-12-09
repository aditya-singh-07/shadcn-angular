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
import { A11yModule } from '@angular/cdk/a11y';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-sheet',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #sheetTpl>
      <div
        data-slot="sheet-content"
        role="dialog"
        aria-modal="true"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        [class]="contentClass()"
      >
        <ng-content />
        @if (showCloseButton()) {
          <button
            type="button"
            data-slot="sheet-close"
            (click)="open.set(false)"
            aria-label="Close"
            class="absolute top-3 right-3 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        }
      </div>
    </ng-template>
  `,
  host: { class: 'contents' },
})
export class SheetComponent implements OnDestroy {
  @ViewChild('sheetTpl', { static: true }) sheetTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly side = input<'top' | 'right' | 'bottom' | 'left'>('right');
  readonly showCloseButton = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() => {
    const s = this.side();
    const sideClasses =
      s === 'right'
        ? 'inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm animate-in slide-in-from-right duration-200'
        : s === 'left'
          ? 'inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm animate-in slide-in-from-left duration-200'
          : s === 'top'
            ? 'inset-x-0 top-0 w-full h-auto border-b animate-in slide-in-from-top duration-200'
            : 'inset-x-0 bottom-0 w-full h-auto border-t animate-in slide-in-from-bottom duration-200';

    return cn(
      'fixed z-50 flex min-h-0 flex-col gap-4 bg-popover bg-clip-padding p-4 text-sm text-popover-foreground shadow-lg outline-none overflow-hidden',
      sideClasses,
      this.class()
    );
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        this.attachOverlay();
      } else {
        this.detachOverlay();
      }
    });
  }

  private attachOverlay(): void {
    if (this.overlayRef) return;
    const pos = this.overlay.position().global();
    const s = this.side();
    if (s === 'right') pos.right('0').top('0').bottom('0');
    else if (s === 'left') pos.left('0').top('0').bottom('0');
    else if (s === 'top') pos.top('0').left('0').right('0');
    else pos.bottom('0').left('0').right('0');

    const isHorizontal = s === 'right' || s === 'left';
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-black/10', 'supports-backdrop-filter:backdrop-blur-xs', 'animate-in', 'fade-in-0', 'duration-150'],
      width: isHorizontal ? '75vw' : '100vw',
      maxWidth: isHorizontal ? '24rem' : '100vw',
      height: isHorizontal ? '100vh' : undefined,
      positionStrategy: pos,
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });

    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });

    this.overlayRef.attach(new TemplatePortal(this.sheetTpl, this.vcr));
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    this.detachOverlay();
  }
}
