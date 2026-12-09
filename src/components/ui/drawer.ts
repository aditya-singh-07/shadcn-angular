import {
  Component,
  Directive,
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

/** Root drawer; opens a slide-in panel from a screen edge. */
@Component({
  selector: 'ui-drawer',
  standalone: true,
  imports: [A11yModule],
  template: `
    @if (trigger()) {
      <div class="contents" (click)="open.set(true)"><ng-content select="[uiDrawerTrigger]" /></div>
    }
    <ng-template #drawerTpl>
      <div
        data-slot="drawer-content"
        role="dialog"
        aria-modal="true"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        [class]="contentClass()"
      >
        @if (direction() === 'bottom' && showHandle()) {
          <div class="mx-auto mt-3 mb-1 h-1.5 w-16 shrink-0 rounded-full bg-muted" data-slot="drawer-swipe-handle"></div>
        }
        <ng-content />
        <button
          type="button"
          data-slot="drawer-close"
          (click)="open.set(false)"
          aria-label="Close"
          class="absolute top-3 right-3 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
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
  readonly showHandle = input<boolean>(false);
  readonly trigger = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() => {
    const d = this.direction();
    const dirCls =
      d === 'bottom'
        ? 'w-full max-h-[85vh] rounded-t-xl border-t animate-in slide-in-from-bottom duration-200'
        : d === 'top'
          ? 'w-full max-h-[85vh] rounded-b-xl border-b animate-in slide-in-from-top duration-200'
          : d === 'left'
            ? 'h-full w-full max-w-sm border-r animate-in slide-in-from-left duration-200'
            : 'h-full w-full max-w-sm border-l animate-in slide-in-from-right duration-200';
    return cn('relative flex flex-col overflow-y-auto bg-popover text-popover-foreground shadow-lg outline-none', dirCls, this.class());
  });

  constructor() {
    effect(() => {
      if (this.open()) this.attachOverlay();
      else this.detachOverlay();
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
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  ngOnDestroy(): void {
    this.detachOverlay();
  }
}

@Directive({ selector: '[uiDrawerTrigger]', standalone: true, host: { 'data-slot': 'drawer-trigger' } })
export class DrawerTriggerDirective {}

@Directive({
  selector: '[uiDrawerClose]',
  standalone: true,
  host: { 'data-slot': 'drawer-close', '(click)': 'drawer.open.set(false)' },
})
export class DrawerCloseDirective {
  protected readonly drawer = inject(DrawerComponent);
}

@Directive({
  selector: '[uiDrawerHeader], ui-drawer-header',
  standalone: true,
  host: { 'data-slot': 'drawer-header', class: 'flex flex-col gap-0.5 p-4 pb-0 text-center md:gap-0.5 md:text-left' },
})
export class DrawerHeaderDirective {}

@Directive({
  selector: '[uiDrawerFooter], ui-drawer-footer',
  standalone: true,
  host: { 'data-slot': 'drawer-footer', class: 'mt-auto flex flex-col gap-2 p-4' },
})
export class DrawerFooterDirective {}

@Directive({
  selector: '[uiDrawerTitle], ui-drawer-title',
  standalone: true,
  host: { 'data-slot': 'drawer-title', class: 'text-base font-semibold text-foreground' },
})
export class DrawerTitleDirective {}

@Directive({
  selector: '[uiDrawerDescription], ui-drawer-description',
  standalone: true,
  host: { 'data-slot': 'drawer-description', class: 'text-sm text-muted-foreground' },
})
export class DrawerDescriptionDirective {}
