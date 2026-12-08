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

export type SheetSide = 'top' | 'right' | 'bottom' | 'left';

@Component({
  selector: 'ui-sheet',
  standalone: true,
  imports: [OverlayModule],
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"sheet"' },
})
export class UiSheet {
  readonly open = model<boolean>(false);
  openSheet() {
    this.open.set(true);
  }
  closeSheet() {
    this.open.set(false);
  }
}

@Component({
  selector: 'ui-sheet-trigger',
  standalone: true,
  template: `<span class="inline-flex" (click)="sheet.openSheet()"><ng-content /></span>`,
})
export class UiSheetTrigger {
  protected readonly sheet = inject(UiSheet);
}

@Component({
  selector: 'ui-sheet-content',
  standalone: true,
  imports: [A11yModule],
  template: `
    <ng-template #sheetTpl>
      <div
        cdkTrapFocus
        cdkTrapFocusAutoCapture
        role="dialog"
        aria-modal="true"
        data-slot="sheet-content"
        [class]="computedClass()"
      >
        <ng-content />
        <button
          type="button"
          aria-label="Close"
          (click)="sheet.closeSheet()"
          class="absolute top-3 right-3 inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
    </ng-template>
  `,
})
export class UiSheetContent {
  protected readonly sheet = inject(UiSheet);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('sheetTpl');

  readonly side = input<SheetSide>('right');
  readonly class = input<string>('');
  private overlayRef: OverlayRef | null = null;

  protected readonly computedClass = computed(() => {
    const s = this.side();
    return cn(
      'fixed z-50 flex flex-col gap-4 bg-background p-6 text-sm shadow-lg outline-none transition-transform duration-200',
      s === 'right' && 'inset-y-0 right-0 h-full w-3/4 max-w-sm border-l animate-in slide-in-from-right',
      s === 'left' && 'inset-y-0 left-0 h-full w-3/4 max-w-sm border-r animate-in slide-in-from-left',
      s === 'top' && 'inset-x-0 top-0 h-auto border-b animate-in slide-in-from-top',
      s === 'bottom' && 'inset-x-0 bottom-0 h-auto border-t animate-in slide-in-from-bottom',
      this.class(),
    );
  });

  constructor() {
    effect((onCleanup) => {
      if (this.sheet.open()) this.attach();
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
    this.overlayRef.backdropClick().subscribe(() => this.sheet.closeSheet());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.sheet.closeSheet();
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}

@Component({
  selector: 'ui-sheet-header',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'flex flex-col gap-1.5' },
})
export class UiSheetHeader {}

@Component({
  selector: 'ui-sheet-title',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'font-heading text-base font-medium text-foreground' },
})
export class UiSheetTitle {}

@Component({
  selector: 'ui-sheet-description',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'text-sm text-muted-foreground' },
})
export class UiSheetDescription {}

@Component({
  selector: 'ui-sheet-footer',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'mt-auto flex flex-col gap-2' },
})
export class UiSheetFooter {}
