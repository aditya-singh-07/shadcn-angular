import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface NavMenuItem {
  label: string;
  description?: string;
  href?: string;
  children?: { label: string; description?: string; href?: string }[];
}

@Component({
  selector: 'ui-navigation-menu',
  standalone: true,
  template: `
    <nav data-slot="navigation-menu" [class]="computedClass()" (mouseleave)="openIndex.set(null)">
      <ul class="flex flex-1 list-none items-center justify-center gap-1">
        @for (item of items(); track item.label; let idx = $index) {
          <li class="relative" (mouseenter)="item.children?.length && openIndex.set(idx)">
            <button
              type="button"
              (click)="item.children?.length ? toggle(idx) : null"
              [attr.aria-expanded]="openIndex() === idx"
              class="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-background px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted focus:bg-muted outline-none cursor-pointer"
            >
              <span>{{ item.label }}</span>
              @if (item.children?.length) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5 transition-transform duration-150" [class.rotate-180]="openIndex() === idx"><path d="m6 9 6 6 6-6"/></svg>
              }
            </button>
            @if (item.children?.length && openIndex() === idx) {
              <div
                data-slot="navigation-menu-content"
                class="absolute top-full left-0 z-50 mt-1.5 w-64 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 duration-100"
              >
                @for (child of item.children; track child.label) {
                  <a
                    [href]="child.href || '#'"
                    (click)="$event.preventDefault(); openIndex.set(null)"
                    class="block rounded-lg p-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <div class="font-medium leading-none">{{ child.label }}</div>
                    @if (child.description) {
                      <p class="mt-1 text-xs text-muted-foreground">{{ child.description }}</p>
                    }
                  </a>
                }
              </div>
            }
          </li>
        }
      </ul>
    </nav>
  `,
  host: {
    class: 'block',
  },
})
export class NavigationMenuComponent {
  readonly items = input<NavMenuItem[]>([]);
  readonly class = input<string>('');
  protected readonly openIndex = signal<number | null>(null);

  protected readonly computedClass = computed(() =>
    cn('relative z-10 flex max-w-max flex-1 items-center justify-center', this.class())
  );

  toggle(idx: number): void {
    this.openIndex.update((cur) => (cur === idx ? null : idx));
  }
}
