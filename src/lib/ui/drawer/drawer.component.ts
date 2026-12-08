import { A11yModule } from '@angular/cdk/a11y';
import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  Component,
  TemplateRef,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-drawer',
  standalone: true,
  imports: [OverlayModule],
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"drawer"' },
})
export class UiDrawer {
  readonly open = model<boolean>(false);
  openDrawer() {
    this.open.set(true);
  }
  closeDrawer() {
    this.open.set(false);
  }
}

@Component({
  selector: 'ui-drawer-trigger',
  standalone: true,
  template: `<span class="inline-flex" (click)="drawer.openDrawer()"><ng-content /></span>`,
})
export class UiDrawerTrigger {
  protected readonly drawer = inject(UiDrawer);
}

@Component({
  selector: 'ui-drawer-content',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #drawerTpl>
      <div
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        role="dialog"
        aria-modal="true"
        data-slot="drawer-content"
        [class]="computedClass()"
      >
        <div class="mx-auto mt-3 mb-2 h-1.5 w-12 shrink-0 rounded-full bg-muted"></div>
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class UiDrawerContent {
  protected readonly drawer = inject(UiDrawer);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('drawerTpl');

  readonly class = input<string>('');
  private overlayRef: OverlayRef | null = null;

  protected readonly computedClass = computed(() =>
    cn(
      'fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl border-t bg-background px-4 pb-6 text-sm shadow-lg outline-none animate-in slide-in-from-bottom duration-200',
      this.class(),
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.drawer.open()) this.attach();
      else this.detach();
      onCleanup(() => this.detach());
    });
  }

  private attach() {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-black/40', 'backdrop-blur-xs'],
      positionStrategy: this.overlay.position().global(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.drawer.closeDrawer());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.drawer.closeDrawer();
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}

@Component({
  selector: 'ui-drawer-header',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'flex flex-col gap-1 p-4 text-center sm:text-left' },
})
export class UiDrawerHeader {}

@Component({
  selector: 'ui-drawer-title',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'font-heading text-base font-medium text-foreground' },
})
export class UiDrawerTitle {}

@Component({
  selector: 'ui-drawer-description',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'text-sm text-muted-foreground' },
})
export class UiDrawerDescription {}

@Component({
  selector: 'ui-drawer-footer',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'mt-auto flex flex-col gap-2 p-4' },
})
export class UiDrawerFooter {}
