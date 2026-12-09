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
      [attr.data-side]="side()"
      class="relative z-50 inline-flex w-fit max-w-xs items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm animate-in fade-in-0 zoom-in-95 duration-100"
    >
      {{ text() }}
      <span
        aria-hidden="true"
        [class]="arrowClass()"
      ></span>
    </div>
  `,
})
export class TooltipPanelComponent {
  readonly text = signal('');
  readonly side = signal<'top' | 'bottom' | 'left' | 'right'>('top');
  protected arrowClass(): string {
    const s = this.side();
    const pos =
      s === 'bottom'
        ? 'left-1/2 -translate-x-1/2 -top-1'
        : s === 'left'
          ? 'top-1/2 -translate-y-1/2 -right-1'
          : s === 'right'
            ? 'top-1/2 -translate-y-1/2 -left-1'
            : 'left-1/2 -translate-x-1/2 -bottom-1';
    return `pointer-events-none absolute z-40 size-2.5 rotate-45 rounded-[2px] bg-foreground ${pos}`;
  }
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
        ? [{ originX: 'center' as const, originY: 'bottom' as const, overlayX: 'center' as const, overlayY: 'top' as const, offsetY: 4 }]
        : side === 'left'
          ? [{ originX: 'start' as const, originY: 'center' as const, overlayX: 'end' as const, overlayY: 'center' as const, offsetX: -4 }]
          : side === 'right'
            ? [{ originX: 'end' as const, originY: 'center' as const, overlayX: 'start' as const, overlayY: 'center' as const, offsetX: 4 }]
            : [{ originX: 'center' as const, originY: 'top' as const, overlayX: 'center' as const, overlayY: 'bottom' as const, offsetY: -4 }];

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.elRef)
        .withPositions(positions),
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });

    const ref = this.overlayRef.attach(new ComponentPortal(TooltipPanelComponent));
    ref.instance.text.set(text);
    ref.instance.side.set(side);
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
