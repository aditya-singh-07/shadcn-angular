import {
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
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
    <nav data-slot="navigation-menu" [class]="computedClass()">
      <ul data-slot="navigation-menu-list" class="group flex flex-1 list-none items-center justify-center gap-0">
        @for (item of items(); track item.label; let idx = $index) {
          <li
            #navItemEl
            data-slot="navigation-menu-item"
            class="relative"
            (mouseenter)="onEnterTrigger(idx, !!item.children?.length)"
            (mouseleave)="scheduleClose()"
          >
            <button
              type="button"
              data-slot="navigation-menu-trigger"
              (click)="item.children?.length ? toggle(idx) : null"
              [attr.aria-expanded]="openIndex() === idx"
              [attr.data-popup-open]="openIndex() === idx ? '' : null"
              class="group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center gap-1 rounded-lg bg-background px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 cursor-pointer"
            >
              <span>{{ item.label }}</span>
              @if (item.children?.length) {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="relative top-px ml-1 size-3 transition duration-300"
                  [class.rotate-180]="openIndex() === idx"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              }
            </button>
          </li>
        }
      </ul>
    </nav>

    <ng-template #menuTpl>
      @if (activeItem(); as item) {
        <div
          data-slot="navigation-menu-content"
          (mouseenter)="cancelClose()"
          (mouseleave)="scheduleClose()"
          class="z-50 w-64 rounded-lg bg-popover p-1 text-popover-foreground shadow ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-150"
        >
          <ul class="grid gap-1 p-1 text-sm">
            @for (child of item.children; track child.label) {
              <li>
                <a
                  data-slot="navigation-menu-link"
                  [href]="child.href || '#'"
                  (click)="$event.preventDefault(); closeNow()"
                  class="flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <div class="font-medium leading-none">{{ child.label }}</div>
                  @if (child.description) {
                    <p class="text-xs text-muted-foreground">{{ child.description }}</p>
                  }
                </a>
              </li>
            }
          </ul>
        </div>
      }
    </ng-template>
  `,
  host: {
    class: 'block',
  },
})
export class NavigationMenuComponent implements OnDestroy {
  @ViewChildren('navItemEl') navItemEls!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('menuTpl', { static: true }) menuTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  readonly items = input<NavMenuItem[]>([]);
  readonly class = input<string>('');
  protected readonly openIndex = signal<number | null>(null);

  protected readonly activeItem = computed(() => {
    const idx = this.openIndex();
    return idx === null ? null : (this.items()[idx] ?? null);
  });

  protected readonly computedClass = computed(() =>
    cn('group/navigation-menu relative flex max-w-max flex-1 items-center justify-center', this.class())
  );

  onEnterTrigger(idx: number, hasChildren: boolean): void {
    this.cancelClose();
    if (hasChildren) {
      this.openAt(idx);
    } else {
      this.closeNow();
    }
  }

  toggle(idx: number): void {
    this.cancelClose();
    if (this.openIndex() === idx) {
      this.closeNow();
    } else {
      this.openAt(idx);
    }
  }

  scheduleClose(): void {
    this.cancelClose();
    this.closeTimer = setTimeout(() => this.closeNow(), 120);
  }

  cancelClose(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  closeNow(): void {
    this.cancelClose();
    this.openIndex.set(null);
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  private openAt(idx: number): void {
    const anchor = this.navItemEls?.get(idx);
    if (!anchor) return;
    if (this.openIndex() === idx && this.overlayRef) return;

    this.closeNow();
    this.openIndex.set(idx);

    this.overlayRef = this.overlay.create({
      hasBackdrop: false,
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(anchor)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -6 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.closeNow();
    });
    this.overlayRef.attach(new TemplatePortal(this.menuTpl, this.vcr));
  }

  ngOnDestroy(): void {
    this.closeNow();
  }
}
