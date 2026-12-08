import {
  Directive,
  ElementRef,
  OnDestroy,
  inject,
  input,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'ui-tooltip-panel',
  standalone: true,
  template: `
    <div
      role="tooltip"
      data-slot="tooltip-content"
      class="z-50 inline-flex w-fit max-w-xs items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95 duration-100"
    >
      {{ text() }}
    </div>
  `,
})
export class TooltipPanelComponent {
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
export class TooltipDirective implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly elRef = inject(ElementRef<HTMLElement>);
  private overlayRef: OverlayRef | null = null;

  readonly uiTooltip = input.required<string>();
  readonly tooltipSide = input<'top' | 'bottom' | 'left' | 'right'>('top');

  show(): void {
    const text = this.uiTooltip();
    if (!text || this.overlayRef) return;

    const side = this.tooltipSide();
    const positions =
      side === 'bottom'
        ? [{ originX: 'center' as const, originY: 'bottom' as const, overlayX: 'center' as const, overlayY: 'top' as const, offsetY: 6 }]
        : side === 'left'
          ? [{ originX: 'start' as const, originY: 'center' as const, overlayX: 'end' as const, overlayY: 'center' as const, offsetX: -6 }]
          : side === 'right'
            ? [{ originX: 'end' as const, originY: 'center' as const, overlayX: 'start' as const, overlayY: 'center' as const, offsetX: 6 }]
            : [{ originX: 'center' as const, originY: 'top' as const, overlayX: 'center' as const, overlayY: 'bottom' as const, offsetY: -6 }];

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.elRef)
        .withPositions(positions),
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });

    const ref = this.overlayRef.attach(new ComponentPortal(TooltipPanelComponent));
    ref.instance.text.set(text);
  }

  hide(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    this.hide();
  }
}
