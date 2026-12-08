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
  selector: 'ui-dialog',
  standalone: true,
  imports: [OverlayModule],
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"dialog"' },
})
export class UiDialog {
  readonly open = model<boolean>(false);

  openDialog() {
    this.open.set(true);
  }
  closeDialog() {
    this.open.set(false);
  }
}

@Component({
  selector: 'ui-dialog-trigger',
  standalone: true,
  template: `<span class="inline-flex" (click)="dialog.openDialog()"><ng-content /></span>`,
  host: { '[attr.data-slot]': '"dialog-trigger"' },
})
export class UiDialogTrigger {
  protected readonly dialog = inject(UiDialog);
}

@Component({
  selector: 'ui-dialog-close',
  standalone: true,
  template: `<span class="inline-flex" (click)="dialog.closeDialog()"><ng-content /></span>`,
  host: { '[attr.data-slot]': '"dialog-close"' },
})
export class UiDialogClose {
  protected readonly dialog = inject(UiDialog);
}

@Component({
  selector: 'ui-dialog-content',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #dialogTpl>
      <div
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        role="dialog"
        aria-modal="true"
        data-slot="dialog-content"
        [class]="computedClass()"
      >
        <ng-content />
        @if (showCloseButton()) {
          <button
            type="button"
            aria-label="Close"
            (click)="dialog.closeDialog()"
            class="absolute top-2.5 right-2.5 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class UiDialogContent {
  protected readonly dialog = inject(UiDialog);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('dialogTpl');

  readonly showCloseButton = input<boolean>(true);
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
      const isOpen = this.dialog.open();
      if (isOpen) {
        this.attach();
      } else {
        this.detach();
      }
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
    this.overlayRef.backdropClick().subscribe(() => this.dialog.closeDialog());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.dialog.closeDialog();
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }
}

@Component({
  selector: 'ui-dialog-header',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"dialog-header"',
    '[class]': 'computedClass()',
  },
})
export class UiDialogHeader {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex flex-col gap-1.5', this.class()));
}

@Component({
  selector: 'ui-dialog-title',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"dialog-title"',
    '[class]': 'computedClass()',
  },
})
export class UiDialogTitle {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-heading text-base leading-none font-medium', this.class()),
  );
}

@Component({
  selector: 'ui-dialog-description',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"dialog-description"',
    '[class]': 'computedClass()',
  },
})
export class UiDialogDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-dialog-footer',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"dialog-footer"',
    '[class]': 'computedClass()',
  },
})
export class UiDialogFooter {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', this.class()),
  );
}
