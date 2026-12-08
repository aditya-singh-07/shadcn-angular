import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'ui-cookie-consent',
  standalone: true,
  template: `
    @if (open()) {
      <div class="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-lg sm:flex-row sm:items-center sm:justify-between">
        <div class="space-y-1">
          <div class="text-sm font-medium">{{ title() }}</div>
          <p class="text-xs text-muted-foreground">{{ description() }}</p>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            (click)="onDecline()"
            class="inline-flex h-8 items-center rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-muted cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            (click)="onAccept()"
            class="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/80 cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    }
  `,
})
export class UiCookieConsent {
  readonly title = input<string>('We use cookies');
  readonly description = input<string>('We use cookies to improve your browsing experience and analyze traffic.');
  readonly open = model<boolean>(true);
  readonly accepted = output<void>();
  readonly declined = output<void>();

  onAccept() {
    this.open.set(false);
    this.accepted.emit();
  }

  onDecline() {
    this.open.set(false);
    this.declined.emit();
  }
}
