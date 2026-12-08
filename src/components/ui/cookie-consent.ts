import { Component, computed, input, model, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface CookieConsentState {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

@Component({
  selector: 'ui-cookie-consent',
  standalone: true,
  template: `
    @if (!dismissed()) {
      <div
        role="dialog"
        aria-label="Cookie consent"
        data-slot="cookie-consent"
        [class]="computedClass()"
      >
        <div class="flex items-start gap-2.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>
          <div class="flex-1 space-y-1">
            <div class="text-sm font-semibold">{{ title() }}</div>
            <p class="text-xs leading-relaxed text-muted-foreground">
              {{ description() }}
            </p>
          </div>
        </div>

        @if (customizing()) {
          <div class="mt-3 space-y-2 border-t pt-3 text-xs">
            <label class="flex items-center justify-between gap-2">
              <span class="font-medium">Strictly necessary</span>
              <span class="text-[11px] text-muted-foreground">Always on</span>
            </label>
            <label class="flex items-center justify-between gap-2 cursor-pointer">
              <span>Functional</span>
              <input type="checkbox" [checked]="functional()" (change)="functional.set($any($event.target).checked)" class="accent-primary" />
            </label>
            <label class="flex items-center justify-between gap-2 cursor-pointer">
              <span>Analytics</span>
              <input type="checkbox" [checked]="analytics()" (change)="analytics.set($any($event.target).checked)" class="accent-primary" />
            </label>
            <label class="flex items-center justify-between gap-2 cursor-pointer">
              <span>Marketing</span>
              <input type="checkbox" [checked]="marketing()" (change)="marketing.set($any($event.target).checked)" class="accent-primary" />
            </label>
          </div>
        }

        <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            (click)="customizing.set(!customizing())"
            class="inline-flex h-7 items-center justify-center rounded-lg px-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            {{ customizing() ? 'Hide options' : 'Customize' }}
          </button>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              (click)="onDecline()"
              class="inline-flex h-7 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-xs font-medium hover:bg-muted cursor-pointer"
            >
              Reject all
            </button>
            @if (customizing()) {
              <button
                type="button"
                (click)="onSave()"
                class="inline-flex h-7 items-center justify-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
              >
                Save
              </button>
            } @else {
              <button
                type="button"
                (click)="onAccept()"
                class="inline-flex h-7 items-center justify-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
              >
                Accept all
              </button>
            }
          </div>
        </div>
      </div>
    }
  `,
  host: {
    class: 'block',
  },
})
export class CookieConsentComponent {
  readonly title = input<string>('We use cookies');
  readonly description = input<string>(
    'We use cookies to enhance your browsing experience and analyze site traffic.'
  );
  readonly dismissed = model<boolean>(false);
  readonly class = input<string>('');
  readonly accept = output<CookieConsentState>();
  readonly decline = output<CookieConsentState>();

  protected readonly customizing = signal(false);
  protected readonly functional = signal(true);
  protected readonly analytics = signal(true);
  protected readonly marketing = signal(false);

  protected readonly computedClass = computed(() =>
    cn(
      'w-full max-w-sm rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg animate-in fade-in-0 slide-in-from-bottom-3 duration-200',
      this.class()
    )
  );

  onAccept(): void {
    this.accept.emit({ necessary: true, functional: true, analytics: true, marketing: true });
    this.dismissed.set(true);
  }

  onDecline(): void {
    this.decline.emit({ necessary: true, functional: false, analytics: false, marketing: false });
    this.dismissed.set(true);
  }

  onSave(): void {
    this.accept.emit({
      necessary: true,
      functional: this.functional(),
      analytics: this.analytics(),
      marketing: this.marketing(),
    });
    this.dismissed.set(true);
  }
}
