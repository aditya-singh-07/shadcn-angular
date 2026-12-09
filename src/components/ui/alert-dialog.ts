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
  selector: 'ui-alert-dialog',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #alertDialogTpl>
      <div
        data-slot="alert-dialog-content"
        [attr.data-size]="size()"
        role="alertdialog"
        aria-modal="true"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        [class]="contentClass()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class AlertDialogComponent implements OnDestroy {
  @ViewChild('alertDialogTpl', { static: true }) alertDialogTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly size = input<'default' | 'sm'>('default');
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'group/alert-dialog-content relative grid w-full gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 outline-none duration-100 data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 animate-in fade-in-0 zoom-in-95',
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
      maxWidth: this.size() === 'sm' ? '20rem' : '24rem',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });
    this.overlayRef.attach(new TemplatePortal(this.alertDialogTpl, this.vcr));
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

@Directive({
  selector: 'ui-alert-dialog-header, [uiAlertDialogHeader]',
  standalone: true,
  host: {
    'data-slot': 'alert-dialog-header',
    '[class]': 'computedClass()',
  },
})
export class AlertDialogHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-dialog-media, [uiAlertDialogMedia]',
  standalone: true,
  host: {
    'data-slot': 'alert-dialog-media',
    '[class]': 'computedClass()',
  },
})
export class AlertDialogMediaDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-dialog-title, [uiAlertDialogTitle]',
  standalone: true,
  host: {
    'data-slot': 'alert-dialog-title',
    '[class]': 'computedClass()',
  },
})
export class AlertDialogTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-dialog-description, [uiAlertDialogDescription]',
  standalone: true,
  host: {
    'data-slot': 'alert-dialog-description',
    '[class]': 'computedClass()',
  },
})
export class AlertDialogDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-alert-dialog-footer, [uiAlertDialogFooter]',
  standalone: true,
  host: {
    'data-slot': 'alert-dialog-footer',
    '[class]': 'computedClass()',
  },
})
export class AlertDialogFooterDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      '-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end',
      this.class()
    )
  );
}
