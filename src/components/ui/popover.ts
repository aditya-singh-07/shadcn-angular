import {
  Component,
  ElementRef,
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
  selector: 'ui-popover',
  standalone: true,
  template: `
    <div #triggerWrapper [class]="triggerWrapperClass()" (click)="toggle()">
      <ng-content select="[uiPopoverTrigger]" />
    </div>
    <ng-template #popoverTpl>
      <div
        data-slot="popover-content"
        [class]="contentClassComputed()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'popover',
    class: 'inline-block',
  },
})
export class PopoverComponent implements OnDestroy {
  @ViewChild('triggerWrapper', { static: true }) triggerWrapper!: ElementRef<HTMLElement>;
  @ViewChild('popoverTpl', { static: true }) popoverTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly class = input<string>('');
  readonly contentClass = input<string>('');
  readonly triggerClass = input<string>('');

  protected readonly triggerWrapperClass = computed(() =>
    cn('inline-block', this.triggerClass())
  );

  protected readonly contentClassComputed = computed(() =>
    cn(
      'z-50 flex w-72 flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden animate-in fade-in-0 zoom-in-95 duration-100',
      this.class(),
      this.contentClass()
    )
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.attachOverlay();
      } else {
        this.detachOverlay();
      }
    });
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  private attachOverlay(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.triggerWrapper)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -6 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });

    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });

    this.overlayRef.attach(new TemplatePortal(this.popoverTpl, this.vcr));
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
