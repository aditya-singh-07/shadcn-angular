import { Component, Directive, ElementRef, HostListener, computed, inject, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

/** Horizontal menu bar holding multiple `ui-menubar-menu`s. */
@Component({
  selector: 'ui-menubar',
  standalone: true,
  template: `<div role="menubar" data-slot="menubar" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MenubarComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex h-8 items-center gap-0.5 rounded-lg border p-[3px]', this.class()));
}

/** A single menu inside the bar. Owns its open state. */
@Component({
  selector: 'ui-menubar-menu',
  standalone: true,
  template: `
    <div class="relative" data-slot="menubar-menu" (mouseleave)="hoverClose()">
      <ng-content select="[uiMenubarTrigger]" />
      @if (open()) {
        <div
          role="menu"
          data-slot="menubar-content"
          [class]="contentClass()"
        >
          <ng-content select="[uiMenubarContent]" />
        </div>
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class MenubarMenuComponent {
  private readonly elRef = inject(ElementRef<HTMLElement>);
  readonly open = signal(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('absolute left-0 top-[calc(100%+8px)] z-50 min-w-36 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 animate-in fade-in-0 zoom-in-95', this.class()),
  );
  protected readonly contentClass = this.computedClass;
  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent): void {
    if (this.open() && !this.elRef.nativeElement.contains(ev.target as Node)) {
      this.open.set(false);
    }
  }
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
  }
  hoverClose(): void {
    // closed on document click or Escape
  }
  toggle(): void {
    this.open.update((v) => !v);
  }
}

@Directive({
  selector: '[uiMenubarTrigger]',
  standalone: true,
  host: {
    'data-slot': 'menubar-trigger',
    '[attr.aria-haspopup]': '"menu"',
    '[attr.aria-expanded]': 'menu?.open() ?? false',
    '[class]': 'computedClass()',
    '(click)': 'onClick()',
  },
})
export class MenubarTriggerDirective {
  protected readonly menu = inject(MenubarMenuComponent, { optional: true });
  readonly class = input<string>('');
  protected onClick(): void {
    this.menu?.toggle();
  }
  protected readonly computedClass = computed(() =>
    cn('flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-none select-none cursor-pointer hover:bg-muted aria-expanded:bg-muted', this.class()),
  );
}

@Directive({ selector: '[uiMenubarContent]', standalone: true })
export class MenubarContentDirective {}

@Directive({
  selector: 'button[uiMenubarItem], a[uiMenubarItem], [uiMenubarItem]',
  standalone: true,
  host: {
    role: 'menuitem',
    'data-slot': 'menubar-item',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class MenubarItemDirective {
  readonly inset = input<boolean>(false);
  readonly variant = input<'default' | 'destructive'>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "group/menubar-item relative flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

@Directive({
  selector: 'ui-menubar-label, [uiMenubarLabel]',
  standalone: true,
  host: { 'data-slot': 'menubar-label', '[attr.data-inset]': 'inset() ? "" : null', '[class]': 'computedClass()' },
})
export class MenubarLabelDirective {
  readonly inset = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('px-1.5 py-1 text-sm font-medium data-inset:pl-7', this.class()));
}

@Directive({
  selector: 'ui-menubar-separator, [uiMenubarSeparator]',
  standalone: true,
  host: { role: 'separator', 'data-slot': 'menubar-separator', '[class]': 'computedClass()' },
})
export class MenubarSeparatorDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('-mx-1 my-1 block h-px bg-border', this.class()));
}

@Directive({
  selector: '[uiMenubarShortcut]',
  standalone: true,
  host: { 'data-slot': 'menubar-shortcut', '[class]': 'computedClass()' },
})
export class MenubarShortcutDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('ml-auto text-xs tracking-widest text-muted-foreground', this.class()));
}

@Directive({ selector: '[uiMenubarGroup]', standalone: true, host: { role: 'group', 'data-slot': 'menubar-group', class: 'block' } })
export class MenubarGroupDirective {}

@Directive({
  selector: '[uiMenubarCheckboxItem]',
  standalone: true,
  host: { role: 'menuitemcheckbox', 'data-slot': 'menubar-checkbox-item', '[attr.aria-checked]': 'checked()', '[class]': 'computedClass()' },
})
export class MenubarCheckboxItemDirective {
  readonly checked = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}

@Directive({ selector: '[uiMenubarRadioGroup]', standalone: true, host: { role: 'group', 'data-slot': 'menubar-radio-group', class: 'block' } })
export class MenubarRadioGroupDirective {}

@Directive({
  selector: '[uiMenubarRadioItem]',
  standalone: true,
  host: { role: 'menuitemradio', 'data-slot': 'menubar-radio-item', '[class]': 'computedClass()' },
})
export class MenubarRadioItemDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn("relative flex cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}

/* Backward-compatible aliases for the simple bar + trigger usage. */
export const MenubarDirective = MenubarComponent;
export const MenubarTriggerComponent = MenubarTriggerDirective;
