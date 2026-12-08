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
  selector: 'ui-alert-dialog',
  standalone: true,
  imports: [OverlayModule],
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"alert-dialog"' },
})
export class UiAlertDialog {
  readonly open = model<boolean>(false);
  openDialog() {
    this.open.set(true);
  }
  closeDialog() {
    this.open.set(false);
  }
}

@Component({
  selector: 'ui-alert-dialog-trigger',
  standalone: true,
  template: `<span class="inline-flex" (click)="dialog.openDialog()"><ng-content /></span>`,
  host: { '[attr.data-slot]': '"alert-dialog-trigger"' },
})
export class UiAlertDialogTrigger {
  protected readonly dialog = inject(UiAlertDialog);
}

@Component({
  selector: 'ui-alert-dialog-cancel, ui-alert-dialog-action',
  standalone: true,
  template: `<span class="inline-flex" (click)="dialog.closeDialog()"><ng-content /></span>`,
})
export class UiAlertDialogAction {
  protected readonly dialog = inject(UiAlertDialog);
}

@Component({
  selector: 'ui-alert-dialog-content',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #tpl>
      <div
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        role="alertdialog"
        aria-modal="true"
        data-slot="alert-dialog-content"
        [class]="computedClass()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class UiAlertDialogContent {
  private readonly dialog = inject(UiAlertDialog);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('tpl');

  readonly class = input<string>('');
  private overlayRef: OverlayRef | null = null;

  protected readonly computedClass = computed(() =>
    cn(
      'relative grid w-[calc(100vw-2rem)] max-w-md gap-4 rounded-xl bg-popover p-5 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-150',
      this.class(),
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.dialog.open()) this.attach();
      else this.detach();
      onCleanup(() => this.detach());
    });
  }

  private attach() {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-black/40', 'backdrop-blur-xs'],
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}

@Component({
  selector: 'ui-alert-dialog-header',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'flex flex-col gap-1.5 text-center sm:text-left' },
})
export class UiAlertDialogHeader {}

@Component({
  selector: 'ui-alert-dialog-title',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'font-heading text-base font-medium' },
})
export class UiAlertDialogTitle {}

@Component({
  selector: 'ui-alert-dialog-description',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'text-sm text-muted-foreground' },
})
export class UiAlertDialogDescription {}

@Component({
  selector: 'ui-alert-dialog-footer',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end' },
})
export class UiAlertDialogFooter {}
