import {
  Component,
  Injectable,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

export type ToastVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'loading';

export interface ToastActionConfig {
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  action?: ToastActionConfig;
  duration: number;
  ending?: boolean;
}

const DEFAULT_LIMIT = 3;

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<ToastItem[]>([]);
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly removeTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private paused = false;

  show(
    title: string,
    options?: {
      description?: string;
      variant?: ToastVariant;
      type?: ToastVariant;
      duration?: number;
      action?: ToastActionConfig;
    }
  ): string {
    const id = Math.random().toString(36).slice(2, 9);
    const variant = options?.variant ?? options?.type ?? 'default';
    const duration = options?.duration ?? (variant === 'loading' ? 0 : 4000);
    const toast: ToastItem = {
      id,
      title,
      description: options?.description,
      variant,
      action: options?.action,
      duration,
    };
    this.toasts.update((list) => [toast, ...list]);
    if (!this.paused) {
      this.startTimer(id, duration);
    }
    return id;
  }

  add(options: {
    title: string;
    description?: string;
    type?: ToastVariant;
    variant?: ToastVariant;
    duration?: number;
    action?: ToastActionConfig;
  }): string {
    return this.show(options.title, options);
  }

  pauseAll(): void {
    this.paused = true;
    for (const timer of this.timers.values()) {
      clearTimeout(timer);
    }
    this.timers.clear();
  }

  resumeAll(): void {
    this.paused = false;
    for (const toast of this.toasts()) {
      if (!toast.ending && toast.duration > 0 && !this.timers.has(toast.id)) {
        this.startTimer(toast.id, toast.duration);
      }
    }
  }

  dismiss(id: string, immediate = false): void {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }

    if (immediate) {
      this.removeNow(id);
      return;
    }

    const target = this.toasts().find((t) => t.id === id);
    if (!target || target.ending) return;

    this.toasts.update((list) =>
      list.map((t) => (t.id === id ? { ...t, ending: true } : t))
    );

    const removeTimer = setTimeout(() => {
      this.removeTimers.delete(id);
      this.removeNow(id);
    }, 280);
    this.removeTimers.set(id, removeTimer);
  }

  private removeNow(id: string): void {
    const rt = this.removeTimers.get(id);
    if (rt) {
      clearTimeout(rt);
      this.removeTimers.delete(id);
    }
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }

  private startTimer(id: string, duration: number): void {
    if (duration <= 0) return;
    const timer = setTimeout(() => this.dismiss(id), duration);
    this.timers.set(id, timer);
  }
}

interface RenderedToast {
  toast: ToastItem;
  visibleIndex: number;
  limited: boolean;
}

@Component({
  selector: 'ui-toaster',
  standalone: true,
  template: `
    <div
      data-slot="toast-viewport"
      role="region"
      aria-label="Notifications"
      (mouseenter)="onMouseEnter()"
      (mousemove)="onMouseEnter()"
      (mouseleave)="onMouseLeave()"
      class="pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full"
    >
      <div class="relative w-full">
        @for (item of renderedToasts(); track item.toast.id) {
          <div
            role="status"
            data-slot="toast"
            [attr.data-expanded]="expanded() ? '' : null"
            [attr.data-behind]="item.visibleIndex > 0 && !expanded() ? '' : null"
            [attr.data-limited]="item.limited ? '' : null"
            [attr.data-ending-style]="item.toast.ending ? '' : null"
            [style.--toast-index]="item.visibleIndex"
            [style.--toast-offset-y.px]="item.visibleIndex * 78"
            [style.--toast-height.px]="70"
            [style.--toast-frontmost-height.px]="70"
            [class]="toastClass(item)"
          >
            <div
              data-slot="toast-content"
              [class]="contentClass(item)"
            >
              @if (item.toast.variant !== 'default') {
                <span
                  data-slot="toast-icon"
                  class="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                >
                  @switch (item.toast.variant) {
                    @case ('success') {
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                    }
                    @case ('info') {
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                    }
                    @case ('warning') {
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                    }
                    @case ('error') {
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-destructive" aria-hidden="true"><path d="m15 9-6 6"/><path d="m9 9 6 6"/><path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/></svg>
                    }
                    @case ('loading') {
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    }
                  }
                </span>
              }

              <div class="flex min-w-0 flex-1 flex-col gap-1">
                <div data-slot="toast-title" class="text-sm font-medium leading-tight">
                  {{ item.toast.title }}
                </div>
                @if (item.toast.description) {
                  <div data-slot="toast-description" class="text-sm text-muted-foreground leading-snug">
                    {{ item.toast.description }}
                  </div>
                }
              </div>

              @if (item.toast.action) {
                <button
                  type="button"
                  data-slot="toast-action"
                  (click)="$event.stopPropagation(); item.toast.action!.onClick(); toastService.dismiss(item.toast.id)"
                  class="inline-flex h-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-[0.8rem] font-medium hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 cursor-pointer"
                >
                  {{ item.toast.action.label }}
                </button>
              }

              <button
                type="button"
                data-slot="toast-close"
                (click)="$event.stopPropagation(); toastService.dismiss(item.toast.id)"
                aria-label="Close toast"
                class="relative inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors after:absolute after:-inset-2 after:content-[''] hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class ToasterComponent {
  protected readonly toastService = inject(ToastService);
  protected readonly expanded = signal(false);
  private pendingMouseLeave = false;

  protected readonly renderedToasts = computed<RenderedToast[]>(() => {
    let activeIdx = 0;
    return this.toastService.toasts().map((toast) => {
      if (toast.ending) {
        return { toast, visibleIndex: 0, limited: false };
      }
      const visibleIndex = activeIdx;
      const limited = activeIdx >= DEFAULT_LIMIT;
      activeIdx++;
      return { toast, visibleIndex, limited };
    });
  });

  constructor() {
    effect(
      () => {
        const list = this.toastService.toasts();
        const hasEnding = list.some((t) => t.ending);
        if (list.length === 0) {
          this.pendingMouseLeave = false;
          this.expanded.set(false);
          this.toastService.resumeAll();
        } else if (!hasEnding && this.pendingMouseLeave) {
          this.pendingMouseLeave = false;
          this.expanded.set(false);
          this.toastService.resumeAll();
        }
      },
      { allowSignalWrites: true }
    );
  }

  onMouseEnter(): void {
    this.pendingMouseLeave = false;
    this.expanded.set(true);
    this.toastService.pauseAll();
  }

  onMouseLeave(): void {
    this.pendingMouseLeave = true;
    const hasEnding = this.toastService.toasts().some((t) => t.ending);
    if (!hasEnding) {
      this.pendingMouseLeave = false;
      this.expanded.set(false);
      this.toastService.resumeAll();
    }
  }

  protected toastClass(item: RenderedToast): string {
    const idx = item.visibleIndex;
    return cn(
      'group/toast pointer-events-auto absolute right-0 bottom-0 w-full origin-bottom rounded-2xl border bg-popover text-popover-foreground shadow-lg will-change-transform outline-none select-none',
      '[--gap:0.75rem] [--height:var(--toast-frontmost-height,70px)] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]',
      'min-h-(--height) [transform:translateY(calc((var(--toast-index)*var(--peek)*-1)-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_280ms,height_150ms]',
      "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
      'data-expanded:[transform:translateY(var(--offset-y))]',
      'data-limited:pointer-events-none data-limited:opacity-0',
      'data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:[transform:translateY(150%)]',
      'animate-in fade-in-0 slide-in-from-bottom-4 duration-300',
      item.toast.ending ? 'z-0' : idx === 0 ? 'z-30' : idx === 1 ? 'z-20' : 'z-10'
    );
  }

  protected contentClass(item: RenderedToast): string {
    return cn(
      'flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
      item.visibleIndex > 0 && !this.expanded() ? 'opacity-0' : 'opacity-100'
    );
  }
}
