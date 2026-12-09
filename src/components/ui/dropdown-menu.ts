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

/** Root: wraps a trigger and renders the menu content in a CDK overlay. */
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
  host: { 'data-slot': 'dropdown-menu', class: 'inline-block' },
})
export class DropdownMenuComponent implements OnDestroy {
  @ViewChild('triggerWrapper', { static: true }) triggerWrapper!: ElementRef<HTMLElement>;
  @ViewChild('menuTpl', { static: true }) menuTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = model<boolean>(false);
  readonly sideOffset = input<number>(4);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 min-w-32 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none animate-in fade-in-0 zoom-in-95',
      this.class(),
    ),
  );

  constructor() {
    effect(() => {
      if (this.open()) this.attachOverlay();
      else this.detachOverlay();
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
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: this.sideOffset() },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -this.sideOffset() },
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
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  ngOnDestroy(): void {
    this.detachOverlay();
  }
}

@Directive({
  selector: '[uiDropdownMenuTrigger]',
  standalone: true,
  host: { 'data-slot': 'dropdown-menu-trigger', '[attr.aria-haspopup]': '"menu"' },
})
export class DropdownMenuTriggerDirective {}

@Directive({
  selector: '[uiDropdownMenuGroup]',
  standalone: true,
  host: { role: 'group', 'data-slot': 'dropdown-menu-group', class: 'block' },
})
export class DropdownMenuGroupDirective {}

@Directive({
  selector: 'button[uiDropdownMenuItem], a[uiDropdownMenuItem], [uiDropdownMenuItem]',
  standalone: true,
  host: {
    role: 'menuitem',
    'data-slot': 'dropdown-menu-item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuItemDirective {
  readonly variant = input<'default' | 'destructive'>('default');
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      "group/dropdown-menu-item relative flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/10 data-[variant=destructive]:hover:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
      this.class(),
    ),
  );
}

@Directive({
  selector: 'ui-dropdown-menu-label, [uiDropdownMenuLabel]',
  standalone: true,
  host: {
    'data-slot': 'dropdown-menu-label',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuLabelDirective {
  readonly inset = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7', this.class()),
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
  protected readonly computedClass = computed(() => cn('-mx-1 my-1 block h-px bg-border', this.class()));
}

@Directive({
  selector: '[uiDropdownMenuShortcut]',
  standalone: true,
  host: {
    'data-slot': 'dropdown-menu-shortcut',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuShortcutDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground',
      this.class(),
    ),
  );
}

/**
 * Submenu. Renders its trigger row inline and, when open, an absolutely
 * positioned sibling panel. Content goes in `[uiDropdownMenuSubContent]`.
 */
@Component({
  selector: 'ui-dropdown-menu-sub',
  standalone: true,
  template: `
    <div class="relative">
      <ng-content select="[uiDropdownMenuSubTrigger]" />
      @if (open()) {
        <div
          role="menu"
          data-slot="dropdown-menu-sub-content"
          [class]="contentClass()"
        >
          <ng-content select="[uiDropdownMenuSubContent]" />
        </div>
      }
    </div>
  `,
  host: { 'data-slot': 'dropdown-menu-sub', class: 'contents' },
})
export class DropdownMenuSubComponent {
  readonly open = model<boolean>(false);
  readonly class = input<string>('');
  protected readonly contentClass = computed(() =>
    cn(
      'absolute left-[calc(100%+4px)] top-[-4px] z-50 w-auto min-w-24 rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 outline-none animate-in fade-in-0 zoom-in-95',
      this.class(),
    ),
  );
}

@Directive({
  selector: '[uiDropdownMenuSubTrigger]',
  standalone: true,
  host: {
    'data-slot': 'dropdown-menu-sub-trigger',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[attr.data-state]': 'sub.open() ? "open" : "closed"',
    '[class]': 'computedClass()',
    '(click)': 'toggleSub()',
  },
})
export class DropdownMenuSubTriggerDirective {
  protected readonly sub = inject(DropdownMenuSubComponent, { optional: true });
  readonly inset = input<boolean>(false);
  readonly class = input<string>('');

  protected toggleSub(): void {
    this.sub?.open.update((v) => !v);
  }

  protected readonly computedClass = computed(() =>
    cn(
      'flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
      this.class(),
    ),
  );
}

/** Marks projected submenu body content. */
@Directive({
  selector: '[uiDropdownMenuSubContent]',
  standalone: true,
})
export class DropdownMenuSubContentDirective {}

@Directive({
  selector: '[uiDropdownMenuCheckboxItem]',
  standalone: true,
  host: {
    role: 'menuitemcheckbox',
    'data-slot': 'dropdown-menu-checkbox-item',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[attr.aria-checked]': 'checked()',
    '[attr.data-state]': 'checked() ? "checked" : "unchecked"',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuCheckboxItemDirective {
  readonly checked = input<boolean>(false);
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-dropdown-menu-item-indicator',
  standalone: true,
  template: `<span data-slot="dropdown-menu-item-indicator" class="pointer-events-none absolute right-2 flex items-center justify-center"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class DropdownMenuItemIndicatorComponent {}

@Directive({
  selector: '[uiDropdownMenuRadioGroup]',
  standalone: true,
  host: { role: 'group', 'data-slot': 'dropdown-menu-radio-group', class: 'block' },
})
export class DropdownMenuRadioGroupDirective {}

@Directive({
  selector: '[uiDropdownMenuRadioItem]',
  standalone: true,
  host: {
    role: 'menuitemradio',
    'data-slot': 'dropdown-menu-radio-item',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class DropdownMenuRadioItemDirective {
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}
