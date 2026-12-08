import { Component, Injectable, inject, signal } from '@angular/core';
import { cn } from '@lib/utils';

export type ToastVariant = 'default' | 'success' | 'info' | 'warning' | 'destructive';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

@Injectable({ providedIn: 'root' })
export class UiToastService {
  readonly toasts = signal<ToastItem[]>([]);

  show(toast: Omit<ToastItem, 'id'>) {
    const id = Math.random().toString(36).slice(2, 9);
    const item: ToastItem = { variant: 'default', duration: 4000, ...toast, id };
    this.toasts.update((list) => [...list, item]);

    if (item.duration && item.duration > 0) {
      setTimeout(() => this.dismiss(id), item.duration);
    }
    return id;
  }

  success(title: string, description?: string) {
    return this.show({ title, description, variant: 'success' });
  }

  error(title: string, description?: string) {
    return this.show({ title, description, variant: 'destructive' });
  }

  dismiss(id: string) {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}

@Component({
  selector: 'ui-toaster',
  standalone: true,
  template: `
    <div
      aria-live="polite"
      class="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2 pointer-events-none"
    >
      @for (t of toastService.toasts(); track t.id) {
        <div
          [class]="toastClass(t.variant)"
          class="pointer-events-auto flex items-start justify-between gap-3 rounded-xl border p-4 shadow-lg animate-in slide-in-from-bottom-4 fade-in-0 duration-150"
        >
          <div class="grid gap-0.5">
            <div class="text-sm font-medium">{{ t.title }}</div>
            @if (t.description) {
              <div class="text-xs opacity-80">{{ t.description }}</div>
            }
          </div>
          <button
            type="button"
            aria-label="Dismiss"
            (click)="toastService.dismiss(t.id)"
            class="inline-flex size-5 items-center justify-center rounded opacity-60 hover:opacity-100 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class UiToaster {
  protected readonly toastService = inject(UiToastService);

  toastClass(variant: ToastVariant = 'default') {
    return cn(
      'bg-popover text-popover-foreground border-border',
      variant === 'success' && 'border-success/30 bg-success/10 text-success',
      variant === 'info' && 'border-info/30 bg-info/10 text-info',
      variant === 'warning' && 'border-warning/30 bg-warning/10 text-warning',
      variant === 'destructive' && 'border-destructive/30 bg-destructive/10 text-destructive',
    );
  }
}
