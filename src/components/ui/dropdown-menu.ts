import {
  Component,
  Directive,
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
  selector: 'ui-dropdown-menu',
  standalone: true,
  template: `
    <div #triggerWrapper class="inline-block" (click)="toggle()">
      <ng-content select="[uiDropdownMenuTrigger]" />
    </div>
    <ng-template #menuTpl>
      <div
        role="menu"
        data-slot="dropdown-menu-content"
        [class]="contentClass()"
        (click)="open.set(false)"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'dropdown-menu',
    class: 'inline-block',
  },
})
export class DropdownMenuComponent implements OnDestroy {
  @ViewChild('triggerWrapper', { static: true }) triggerWrapper!: ElementRef<HTMLElement>;
  @ViewChild('menuTpl', { static: true }) menuTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 min-w-40 overflow-hidden rounded-xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none animate-in fade-in-0 zoom-in-95 duration-100',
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
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
          { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 4 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });

    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });

    this.overlayRef.attach(new TemplatePortal(this.menuTpl, this.vcr));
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
  selector: 'button[uiDropdownMenuItem], a[uiDropdownMenuItem], [uiDropdownMenuItem]',
  standalone: true,
  host: {
    role: 'menuitem',
    'data-slot': 'dropdown-menu-item',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuItemDirective {
  readonly variant = input<'default' | 'destructive'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      "relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/10 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-dropdown-menu-label, [uiDropdownMenuLabel]',
  standalone: true,
  host: {
    'data-slot': 'dropdown-menu-label',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuLabelDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('block px-2 py-1.5 text-xs font-medium text-muted-foreground', this.class())
  );
}

@Directive({
  selector: 'ui-dropdown-menu-separator, [uiDropdownMenuSeparator]',
  standalone: true,
  host: {
    role: 'separator',
    'data-slot': 'dropdown-menu-separator',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuSeparatorDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('my-1 block h-px bg-border -mx-1', this.class())
  );
}
