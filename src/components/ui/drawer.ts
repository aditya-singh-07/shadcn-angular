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
  selector: 'ui-drawer',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #drawerTpl>
      <div
        data-slot="drawer-content"
        role="dialog"
        aria-modal="true"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        [class]="contentClass()"
      >
        @if (direction() === 'bottom') {
          <div class="mx-auto mt-3 mb-1 h-1.5 w-16 shrink-0 rounded-full bg-muted"></div>
        }
        <div class="flex flex-col gap-3 p-4">
          <ng-content />
        </div>
      </div>
    </ng-template>
  `,
})
export class DrawerComponent implements OnDestroy {
  @ViewChild('drawerTpl', { static: true }) drawerTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly direction = input<'bottom' | 'top' | 'left' | 'right'>('bottom');
  readonly class = input<string>('');

  protected readonly contentClass = computed(() => {
    const d = this.direction();
    const dirCls =
      d === 'bottom'
        ? 'w-full rounded-t-xl border-t animate-in slide-in-from-bottom duration-200'
        : d === 'top'
          ? 'w-full rounded-b-xl border-b animate-in slide-in-from-top duration-200'
          : d === 'left'
            ? 'h-full w-full border-r animate-in slide-in-from-left duration-200'
            : 'h-full w-full border-l animate-in slide-in-from-right duration-200';
    return cn('bg-popover text-popover-foreground shadow-lg outline-none', dirCls, this.class());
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
    const d = this.direction();
    const pos = this.overlay.position().global();
    if (d === 'bottom') pos.bottom('0').left('0').right('0');
    else if (d === 'top') pos.top('0').left('0').right('0');
    else if (d === 'left') pos.left('0').top('0').bottom('0');
    else pos.right('0').top('0').bottom('0');

    const isHorizontal = d === 'left' || d === 'right';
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
    this.overlayRef.attach(new TemplatePortal(this.drawerTpl, this.vcr));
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
