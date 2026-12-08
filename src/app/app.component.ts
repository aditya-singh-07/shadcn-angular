import { Component, computed, inject, signal } from '@angular/core';
import {
  BadgeDirective,
  ButtonDirective,
  IndicatorComponent,
  SheetComponent,
  ToastService,
  ToasterComponent,
} from '@/components/ui';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  type CatalogItem,
  type ComponentCategory,
} from './showcase/catalog';
import { ShowcaseSidebarComponent } from './showcase/sidebar.component';
import { ComponentPreviewComponent } from './showcase/component-preview.component';
import { ThemePanelComponent } from './showcase/theme-panel.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    BadgeDirective,
    ButtonDirective,
    IndicatorComponent,
    SheetComponent,
    ToasterComponent,
    ShowcaseSidebarComponent,
    ComponentPreviewComponent,
    ThemePanelComponent,
  ],
  template: `
    <div class="flex h-screen overflow-hidden bg-background text-foreground">
      <!-- Desktop Side Panel -->
      <div class="hidden md:flex h-full">
        <app-showcase-sidebar [(selectedId)]="selectedId" />
      </div>

      <!-- Mobile Side Panel Sheet -->
      <ui-sheet [(open)]="mobileMenuOpen" side="left" class="p-0 w-64">
        <app-showcase-sidebar
          [selectedId]="selectedId()"
          (selectedIdChange)="selectedId.set($event); mobileMenuOpen.set(false)"
        />
      </ui-sheet>

      <!-- Main Content Area -->
      <div class="flex flex-1 flex-col overflow-hidden">
        <header class="flex h-13 shrink-0 items-center justify-between border-b bg-background/80 px-4 md:px-6 backdrop-blur-md">
          <div class="flex items-center gap-3">
            <button
              uiButton
              variant="outline"
              size="sm"
              class="md:hidden"
              (click)="mobileMenuOpen.set(true)"
            >
              Menu
            </button>
            <span class="font-heading text-sm font-semibold">
              {{ headerTitle() }}
            </span>
            <span uiBadge variant="secondary" class="hidden sm:inline-flex">
              Angular 18 + Tailwind v4
            </span>
            <ui-indicator variant="success" [label]="totalCount + ' Components'" class="hidden lg:inline-flex" />
          </div>

          <div class="flex items-center gap-2">
            @if (selectedId() !== 'all') {
              <button uiButton variant="ghost" size="sm" (click)="selectedId.set('all')">
                Show All
              </button>
            }
            <button
              uiButton
              size="sm"
              (click)="toast.show('shadcn-angular', { description: 'All ' + totalCount + ' components loaded.', variant: 'success' })"
            >
              Toast
            </button>
            <button
              uiButton
              variant="outline"
              size="icon-sm"
              aria-label="Customize theme"
              aria-haspopup="dialog"
              [attr.aria-expanded]="themeOpen()"
              (click)="themeOpen.set(true)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4">
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
              </svg>
            </button>
          </div>
        </header>

        <main class="flex-1 overflow-y-auto p-4 md:p-6">
          @if (selectedId() === 'all') {
            <div class="mx-auto max-w-6xl space-y-10">
              @for (group of groupedItems(); track group.category) {
                <section class="space-y-4">
                  <div class="flex items-center gap-2 border-b pb-2">
                    <h2 class="font-heading text-base font-semibold tracking-tight">
                      {{ group.category }}
                    </h2>
                    <span uiBadge variant="outline">{{ group.items.length }}</span>
                  </div>
                  <div class="grid gap-5 md:grid-cols-2">
                    @for (item of group.items; track item.id) {
                      <app-component-preview [item]="item" />
                    }
                  </div>
                </section>
              }
            </div>
          } @else {
            <div class="mx-auto max-w-3xl">
              @for (item of visibleItems(); track item.id) {
                <app-component-preview [item]="item" />
              }
            </div>
          }
        </main>
      </div>

      <ui-sheet [(open)]="themeOpen" side="right" class="h-full w-full max-w-sm gap-0 border-l-0 p-0">
        <app-theme-panel />
      </ui-sheet>

      <ui-toaster />
    </div>
  `,
})
export class AppComponent {
  readonly toast = inject(ToastService);
  protected readonly totalCount = COMPONENT_CATALOG.length;

  readonly selectedId = signal<string>('all');
  readonly mobileMenuOpen = signal(false);
  readonly themeOpen = signal(false);

  protected readonly groupedItems = computed(() =>
    COMPONENT_CATEGORIES.map((category: ComponentCategory) => ({
      category,
      items: COMPONENT_CATALOG.filter((c: CatalogItem) => c.category === category),
    }))
  );

  protected readonly visibleItems = computed(() => {
    const id = this.selectedId();
    if (id === 'all') return COMPONENT_CATALOG;
    return COMPONENT_CATALOG.filter((c) => c.id === id);
  });

  protected readonly headerTitle = computed(() => {
    const id = this.selectedId();
    if (id === 'all') return `All Components (${this.totalCount})`;
    return COMPONENT_CATALOG.find((c) => c.id === id)?.label ?? 'Showcase';
  });
}
