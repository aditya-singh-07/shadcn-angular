import {
  Component,
  ElementRef,
  TemplateRef,
  ViewContainerRef,
  computed,
  inject,
  input,
  model,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-popover',
  standalone: true,
  template: `
    <div #triggerWrap class="inline-block" (click)="toggle()">
      <ng-content select="[popoverTrigger]" />
    </div>
    <ng-template #panelTpl>
      <div
        data-slot="popover-content"
        [class]="contentClass()"
        (click)="$event.stopPropagation()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class UiPopover implements OnDestroy {
  readonly open = model<boolean>(false);
  readonly class = input<string>('');

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly triggerWrap = viewChild<ElementRef<HTMLElement>>('triggerWrap');
  private readonly panelTpl = viewChild<TemplateRef<unknown>>('panelTpl');
  private overlayRef: OverlayRef | null = null;

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 w-72 rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100',
      this.class(),
    ),
  );

  toggle() {
    if (this.open()) this.close();
    else this.show();
  }

  show() {
    const trigger = this.triggerWrap();
    const tpl = this.panelTpl();
    if (!trigger || !tpl) return;

    if (!this.overlayRef) {
      const positionStrategy = this.overlay
        .position()
        .flexibleConnectedTo(trigger)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -6 },
        ]);

      this.overlayRef = this.overlay.create({
        positionStrategy,
        hasBackdrop: true,
        backdropClass: 'cdk-overlay-transparent-backdrop',
        scrollStrategy: this.overlay.scrollStrategies.reposition(),
      });

      this.overlayRef.backdropClick().subscribe(() => this.close());
    }

    if (!this.overlayRef.hasAttached()) {
      this.overlayRef.attach(new TemplatePortal(tpl, this.vcr));
    }
    this.open.set(true);
  }

  close() {
    if (this.overlayRef?.hasAttached()) {
      this.overlayRef.detach();
    }
    this.open.set(false);
  }

  ngOnDestroy() {
    this.overlayRef?.dispose();
  }
}
