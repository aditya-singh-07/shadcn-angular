import {
  Component,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-context-menu',
  standalone: true,
  template: `
    <div (contextmenu)="onContextMenu($event)" class="contents">
      <ng-content select="[uiContextMenuTrigger]" />
    </div>
    <ng-template #menuTpl>
      <div
        role="menu"
        data-slot="context-menu-content"
        [class]="contentClass()"
        (click)="close()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'context-menu',
    class: 'block',
  },
})
export class ContextMenuComponent implements OnDestroy {
  @ViewChild('menuTpl', { static: true }) menuTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly open = signal(false);
  readonly class = input<string>('');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 min-w-36 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none animate-in fade-in-0 zoom-in-95',
      this.class()
    )
  );

  onContextMenu(event: MouseEvent): void {
    event.preventDefault();
    this.close();
    const strategy = this.overlay
      .position()
      .flexibleConnectedTo({ x: event.clientX, y: event.clientY })
      .withPositions([
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
        { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top' },
      ]);

    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: strategy,
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.close());
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.close();
    });
    this.overlayRef.attach(new TemplatePortal(this.menuTpl, this.vcr));
    this.open.set(true);
  }

  close(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
    this.open.set(false);
  }

  ngOnDestroy(): void {
    this.close();
  }
}

/* ---- Composable parts (mirror source `context-menu`) ---- */

import { Directive } from '@angular/core';

@Directive({ selector: '[uiContextMenuTrigger]', standalone: true, host: { 'data-slot': 'context-menu-trigger' } })
export class ContextMenuTriggerDirective {}

@Directive({ selector: '[uiContextMenuGroup]', standalone: true, host: { role: 'group', 'data-slot': 'context-menu-group', class: 'block' } })
export class ContextMenuGroupDirective {}

@Directive({
  selector: 'ui-context-menu-label, [uiContextMenuLabel]',
  standalone: true,
  host: { 'data-slot': 'context-menu-label', '[attr.data-inset]': 'inset() ? "" : null', '[class]': 'computedClass()' },
})
export class ContextMenuLabelDirective {
  readonly inset = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7', this.class()));
}

@Directive({
  selector: 'button[uiContextMenuItem], a[uiContextMenuItem], [uiContextMenuItem]',
  standalone: true,
  host: {
    role: 'menuitem',
    'data-slot': 'context-menu-item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class ContextMenuItemDirective {
  readonly variant = input<'default' | 'destructive'>('default');
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "group/context-menu-item relative flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/10 data-[variant=destructive]:hover:text-destructive data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

@Directive({ selector: '[uiContextMenuShortcut]', standalone: true, host: { 'data-slot': 'context-menu-shortcut', '[class]': 'computedClass()' } })
export class ContextMenuShortcutDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('ml-auto text-xs tracking-widest text-muted-foreground group-focus/context-menu-item:text-accent-foreground', this.class()));
}

@Directive({ selector: 'ui-context-menu-separator, [uiContextMenuSeparator]', standalone: true, host: { role: 'separator', 'data-slot': 'context-menu-separator', class: 'pointer-events-none -mx-1 my-1 block h-px bg-border' } })
export class ContextMenuSeparatorDirective {}

@Component({
  selector: 'ui-context-menu-sub',
  standalone: true,
  template: `
    <div class="relative">
      <ng-content select="[uiContextMenuSubTrigger]" />
      @if (open()) {
        <div role="menu" data-slot="context-menu-sub-content" [class]="contentClass()">
          <ng-content select="[uiContextMenuSubContent]" />
        </div>
      }
    </div>
  `,
  host: { 'data-slot': 'context-menu-sub', class: 'contents' },
})
export class ContextMenuSubComponent {
  readonly open = signal(false);
  readonly class = input<string>('');
  protected readonly contentClass = computed(() =>
    cn('absolute left-[calc(100%+4px)] top-[-4px] z-50 w-auto min-w-32 rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95', this.class()),
  );
}

@Directive({
  selector: '[uiContextMenuSubTrigger]',
  standalone: true,
  host: {
    'data-slot': 'context-menu-sub-trigger',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[attr.data-state]': 'sub.open() ? "open" : "closed"',
    '[class]': 'computedClass()',
    '(click)': 'toggle()',
  },
})
export class ContextMenuSubTriggerDirective {
  protected readonly sub = inject(ContextMenuSubComponent, { optional: true });
  readonly inset = input<boolean>(false);
  readonly class = input<string>('');
  protected toggle(): void {
    this.sub?.open.update((v) => !v);
  }
  protected readonly computedClass = computed(() =>
    cn('flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4', this.class()),
  );
}

@Directive({ selector: '[uiContextMenuSubContent]', standalone: true })
export class ContextMenuSubContentDirective {}

@Directive({
  selector: '[uiContextMenuCheckboxItem]',
  standalone: true,
  host: {
    role: 'menuitemcheckbox',
    'data-slot': 'context-menu-checkbox-item',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[attr.aria-checked]': 'checked()',
    '[class]': 'computedClass()',
  },
})
export class ContextMenuCheckboxItemDirective {
  readonly checked = input<boolean>(false);
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}

@Directive({ selector: '[uiContextMenuRadioGroup]', standalone: true, host: { role: 'group', 'data-slot': 'context-menu-radio-group', class: 'block' } })
export class ContextMenuRadioGroupDirective {}

@Directive({
  selector: '[uiContextMenuRadioItem]',
  standalone: true,
  host: {
    role: 'menuitemradio',
    'data-slot': 'context-menu-radio-item',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class ContextMenuRadioItemDirective {
  readonly inset = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}
