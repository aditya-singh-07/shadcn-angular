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
  model,
  output,
  viewChild,
} from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-dropdown-menu',
  standalone: true,
  template: `<ng-content />`,
  host: { '[attr.data-slot]': '"dropdown-menu"', class: 'inline-block' },
})
export class UiDropdownMenu {
  readonly open = model<boolean>(false);
  triggerEl: ElementRef<HTMLElement> | null = null;

  toggle() {
    this.open.update((v) => !v);
  }
  close() {
    this.open.set(false);
  }
}

@Component({
  selector: 'ui-dropdown-menu-trigger',
  standalone: true,
  template: `<span class="inline-flex" (click)="menu.toggle()"><ng-content /></span>`,
})
export class UiDropdownMenuTrigger {
  protected readonly menu = inject(UiDropdownMenu);
  private readonly el = inject(ElementRef<HTMLElement>);

  constructor() {
    this.menu.triggerEl = this.el;
  }
}

@Component({
  selector: 'ui-dropdown-menu-content',
  standalone: true,
  template: `
    <ng-template #tpl>
      <div role="menu" data-slot="dropdown-menu-content" [class]="computedClass()">
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class UiDropdownMenuContent {
  private readonly menu = inject(UiDropdownMenu);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = viewChild.required<TemplateRef<unknown>>('tpl');

  readonly class = input<string>('');
  private overlayRef: OverlayRef | null = null;

  protected readonly computedClass = computed(() =>
    cn(
      'z-50 min-w-44 overflow-hidden rounded-xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100',
      this.class(),
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.menu.open()) this.attach();
      else this.detach();
      onCleanup(() => this.detach());
    });
  }

  private attach() {
    if (this.overlayRef || !this.menu.triggerEl) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.menu.triggerEl)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
          { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 6 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.menu.close());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.menu.close();
    });
    this.overlayRef.attach(new TemplatePortal(this.tpl(), this.vcr));
  }

  private detach() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}

@Component({
  selector: 'ui-dropdown-menu-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'menuitem',
    '[attr.data-slot]': '"dropdown-menu-item"',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
    '(click)': 'onClick()',
  },
})
export class UiDropdownMenuItem {
  private readonly menu = inject(UiDropdownMenu, { optional: true });
  readonly variant = input<'default' | 'destructive'>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  readonly selected = output<void>();

  protected readonly computedClass = computed(() =>
    cn(
      "relative flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none transition-colors hover:bg-accent hover:text-accent-foreground [&_svg:not([class*='size-'])]:size-4",
      this.variant() === 'destructive' && 'text-destructive hover:bg-destructive/10 hover:text-destructive',
      this.disabled() && 'pointer-events-none opacity-50',
      this.class(),
    ),
  );

  onClick() {
    if (this.disabled()) return;
    this.selected.emit();
    this.menu?.close();
  }
}

@Component({
  selector: 'ui-dropdown-menu-label',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'block px-2 py-1.5 text-xs font-medium text-muted-foreground' },
})
export class UiDropdownMenuLabel {}

@Component({
  selector: 'ui-dropdown-menu-separator',
  standalone: true,
  template: '',
  host: { class: 'my-1 block h-px bg-border -mx-1' },
})
export class UiDropdownMenuSeparator {}
