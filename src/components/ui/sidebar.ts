import { Component, Directive, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-sidebar, [uiSidebar]',
  standalone: true,
  host: {
    'data-slot': 'sidebar',
    '[attr.data-collapsed]': 'collapsed() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class SidebarDirective {
  readonly collapsed = model<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200',
      this.collapsed() ? 'w-14' : 'w-60',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-sidebar-header, [uiSidebarHeader]',
  standalone: true,
  host: {
    'data-slot': 'sidebar-header',
    '[class]': 'computedClass()',
  },
})
export class SidebarHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-col gap-2 p-3 border-b border-sidebar-border', this.class())
  );
}

@Directive({
  selector: 'ui-sidebar-content, [uiSidebarContent]',
  standalone: true,
  host: {
    'data-slot': 'sidebar-content',
    '[class]': 'computedClass()',
  },
})
export class SidebarContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-1 flex-col gap-1 overflow-y-auto p-2', this.class())
  );
}

@Component({
  selector: 'button[uiSidebarMenuButton], a[uiSidebarMenuButton]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'sidebar-menu-button',
    '[attr.data-active]': 'active() ? "" : null',
    '[class]': 'computedClass()',
  },
})
export class SidebarMenuButtonComponent {
  readonly active = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active]:bg-sidebar-accent data-[active]:font-medium data-[active]:text-sidebar-accent-foreground cursor-pointer',
      this.class()
    )
  );
}
