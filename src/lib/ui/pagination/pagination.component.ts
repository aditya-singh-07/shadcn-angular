import { Component, computed, input, model } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-pagination',
  standalone: true,
  template: `
    <nav aria-label="pagination" class="mx-auto flex w-full justify-center">
      <ul class="flex items-center gap-1">
        <li>
          <button
            type="button"
            [disabled]="page() <= 1"
            (click)="goTo(page() - 1)"
            class="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m15 18-6-6 6-6"/></svg>
            <span class="hidden sm:inline">Previous</span>
          </button>
        </li>
        @for (p of pages(); track p) {
          <li>
            <button
              type="button"
              (click)="goTo(p)"
              [class]="pageClass(p)"
            >
              {{ p }}
            </button>
          </li>
        }
        <li>
          <button
            type="button"
            [disabled]="page() >= totalPages()"
            (click)="goTo(page() + 1)"
            class="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
          >
            <span class="hidden sm:inline">Next</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </li>
      </ul>
    </nav>
  `,
})
export class UiPagination {
  readonly totalPages = input<number>(1);
  readonly page = model<number>(1);

  protected readonly pages = computed(() =>
    Array.from({ length: Math.max(1, this.totalPages()) }, (_, i) => i + 1),
  );

  goTo(p: number) {
    if (p >= 1 && p <= this.totalPages()) {
      this.page.set(p);
    }
  }

  pageClass(p: number) {
    return cn(
      'inline-flex size-8 items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer',
      p === this.page()
        ? 'border border-border bg-background shadow-xs'
        : 'hover:bg-muted text-muted-foreground hover:text-foreground',
    );
  }
}
