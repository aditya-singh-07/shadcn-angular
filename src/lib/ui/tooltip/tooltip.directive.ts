import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, Directive, ElementRef, OnDestroy, inject, input, signal } from '@angular/core';

@Component({
  selector: 'ui-tooltip-panel',
  standalone: true,
  template: `
    <div
      role="tooltip"
      data-slot="tooltip-content"
      class="z-50 max-w-xs rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md animate-in fade-in-0 zoom-in-95 duration-100"
    >
      {{ text() }}
    </div>
  `,
})
export class UiTooltipPanel {
  readonly text = signal('');
}

@Directive({
  selector: '[uiTooltip]',
  standalone: true,
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focus)': 'show()',
    '(blur)': 'hide()',
  },
})
export class UiTooltip implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly uiTooltip = input.required<string>();
  readonly tooltipSide = input<'top' | 'bottom' | 'left' | 'right'>('top');

  private overlayRef: OverlayRef | null = null;

  show() {
    if (!this.uiTooltip() || this.overlayRef) return;
    const pos = this.tooltipSide();
    const positions = {
      top: [{ originX: 'center' as const, originY: 'top' as const, overlayX: 'center' as const, overlayY: 'bottom' as const, offsetY: -6 }],
      bottom: [{ originX: 'center' as const, originY: 'bottom' as const, overlayX: 'center' as const, overlayY: 'top' as const, offsetY: 6 }],
      left: [{ originX: 'start' as const, originY: 'center' as const, overlayX: 'end' as const, overlayY: 'center' as const, offsetX: -6 }],
      right: [{ originX: 'end' as const, originY: 'center' as const, overlayX: 'start' as const, overlayY: 'center' as const, offsetX: 6 }],
    }[pos];

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.el)
        .withPositions(positions),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    const ref = this.overlayRef.attach(new ComponentPortal(UiTooltipPanel));
    ref.instance.text.set(this.uiTooltip());
  }

  hide() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  ngOnDestroy() {
    this.hide();
  }
}
