import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  Component,
  ElementRef,
  TemplateRef,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-hover-card',
  standalone: true,
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"hover-card"', class: 'inline-block' },
})
export class UiHoverCard {
  readonly open = signal(false);
  triggerEl: ElementRef<HTMLElement> | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;

  scheduleOpen() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.open.set(true), 150);
  }

  scheduleClose() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.open.set(false), 150);
  }
}

@Component({
  selector: 'ui-hover-card-trigger',
  standalone: true,
  template: `<span class="inline-flex" (mouseenter)="card.scheduleOpen()" (mouseleave)="card.scheduleClose()"><ng-content /></span>`,
})
export class UiHoverCardTrigger {
  protected readonly card = inject(UiHoverCard);
  private readonly el = inject(ElementRef<HTMLElement>);

  constructor() {
    this.card.triggerEl = this.el;
  }
}

@Component({
  selector: 'ui-hover-card-content',
  standalone: true,
  template: `
    <ng-template #tpl>
      <div
        (mouseenter)="card.scheduleOpen()"
        (mouseleave)="card.scheduleClose()"
        [class]="computedClass()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class UiHoverCardContent {
  protected readonly card = inject(UiHoverCard);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('tpl');

  readonly class = input<string>('');
  private overlayRef: OverlayRef | null = null;

  protected readonly computedClass = computed(() =>
    cn(
      'z-50 w-72 rounded-xl bg-popover p-3 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100',
      this.class(),
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.card.open()) this.attach();
      else this.detach();
      onCleanup(() => this.detach());
    });
  }

  private attach() {
    if (this.overlayRef || !this.card.triggerEl) return;
    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.card.triggerEl)
        .withPositions([
          { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 6 },
          { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -6 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}
