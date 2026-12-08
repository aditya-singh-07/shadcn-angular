import {
  Component,
  Directive,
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
import { A11yModule } from '@angular/cdk/a11y';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-dialog',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #dialogTpl>
      <div
        data-slot="dialog-content"
        role="dialog"
        aria-modal="true"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        [class]="contentClass()"
      >
        <ng-content />
        @if (showCloseButton()) {
          <button
            type="button"
            data-slot="dialog-close"
            (click)="close()"
            aria-label="Close"
            class="absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class DialogComponent implements OnDestroy {
  @ViewChild('dialogTpl', { static: true }) dialogTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly showCloseButton = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'relative grid w-full max-w-[calc(100vw-2rem)] sm:max-w-sm gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 shadow-lg outline-none animate-in fade-in-0 zoom-in-95 duration-100',
      this.class()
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

  private attachOverlay(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: ['fixed', 'inset-0', 'bg-black/10', 'supports-backdrop-filter:backdrop-blur-xs', 'animate-in', 'fade-in-0', 'duration-100'],
      width: 'calc(100vw - 2rem)',
      maxWidth: '24rem',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });

    this.overlayRef.backdropClick().subscribe(() => this.close());
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.close();
    });

    const portal = new TemplatePortal(this.dialogTpl, this.vcr);
    this.overlayRef.attach(portal);
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  close(): void {
    this.open.set(false);
  }

  ngOnDestroy(): void {
    this.detachOverlay();
  }
}

@Directive({
  selector: 'ui-dialog-header, [uiDialogHeader]',
  standalone: true,
  host: {
    'data-slot': 'dialog-header',
    '[class]': 'computedClass()',
  },
})
export class DialogHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-col gap-1.5 text-left', this.class())
  );
}

@Directive({
  selector: 'ui-dialog-title, [uiDialogTitle]',
  standalone: true,
  host: {
    'data-slot': 'dialog-title',
    '[class]': 'computedClass()',
  },
})
export class DialogTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('font-heading text-base leading-none font-semibold', this.class())
  );
}

@Directive({
  selector: 'ui-dialog-description, [uiDialogDescription]',
  standalone: true,
  host: {
    'data-slot': 'dialog-description',
    '[class]': 'computedClass()',
  },
})
export class DialogDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.class())
  );
}

@Directive({
  selector: 'ui-dialog-footer, [uiDialogFooter]',
  standalone: true,
  host: {
    'data-slot': 'dialog-footer',
    '[class]': 'computedClass()',
  },
})
export class DialogFooterDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', this.class())
  );
}
