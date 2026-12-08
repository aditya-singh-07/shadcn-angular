import {
  Component,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-context-menu',
  standalone: true,
  template: `
    <div (contextmenu)="onContextMenu($event)" class="contents">
      <ng-content select="[uiContextMenuTrigger]" />
    </div>
    <ng-template #menuTpl>
      <div
        role="menu"
        data-slot="context-menu-content"
        [class]="contentClass()"
        (click)="close()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'context-menu',
    class: 'block',
  },
})
export class ContextMenuComponent implements OnDestroy {
  @ViewChild('menuTpl', { static: true }) menuTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = signal(false);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 min-w-44 overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100',
      this.class()
    )
  );

  onContextMenu(event: MouseEvent): void {
    event.preventDefault();
    this.close();
    const strategy = this.overlay
      .position()
      .flexibleConnectedTo({ x: event.clientX, y: event.clientY })
      .withPositions([
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
        { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top' },
      ]);

    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: strategy,
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.close());
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.close();
    });
    this.overlayRef.attach(new TemplatePortal(this.menuTpl, this.vcr));
    this.open.set(true);
  }

  close(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
    this.open.set(false);
  }

  ngOnDestroy(): void {
    this.close();
  }
}
