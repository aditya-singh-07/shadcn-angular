import {
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-hover-card',
  standalone: true,
  template: `
    <div
      #triggerWrapper
      class="inline-block"
      (mouseenter)="scheduleOpen()"
      (mouseleave)="scheduleClose()"
    >
      <ng-content select="[uiHoverCardTrigger]" />
    </div>
    <ng-template #hoverTpl>
      <div
        data-slot="hover-card-content"
        [class]="contentClass()"
        (mouseenter)="cancelClose()"
        (mouseleave)="scheduleClose()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'hover-card',
    class: 'inline-block',
  },
})
export class HoverCardComponent implements OnDestroy {
  @ViewChild('triggerWrapper', { static: true }) triggerWrapper!: ElementRef<HTMLElement>;
  @ViewChild('hoverTpl', { static: true }) hoverTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;
  private openTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 w-64 rounded-lg bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden animate-in fade-in-0 zoom-in-95 duration-100',
      this.class()
    )
  );

  scheduleOpen(): void {
    this.cancelClose();
    if (this.overlayRef) return;
    this.openTimer = setTimeout(() => this.attachOverlay(), 150);
  }

  scheduleClose(): void {
    if (this.openTimer) {
      clearTimeout(this.openTimer);
      this.openTimer = null;
    }
    this.closeTimer = setTimeout(() => this.detachOverlay(), 200);
  }

  cancelClose(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  private attachOverlay(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.triggerWrapper)
        .withPositions([
          { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 6 },
          { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -6 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.attach(new TemplatePortal(this.hoverTpl, this.vcr));
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    if (this.openTimer) clearTimeout(this.openTimer);
    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.detachOverlay();
  }
}
