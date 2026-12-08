import { Component, computed, input, model } from '@angular/core';
import { cn } from '@lib/utils';
import { UiPopover } from '../popover/popover.component';
import { UiCalendar } from '../calendar/calendar.component';

@Component({
  selector: 'ui-date-picker',
  standalone: true,
  imports: [UiPopover, UiCalendar],
  template: `
    <ui-popover [(open)]="open">
      <button
        popoverTrigger
        type="button"
        [class]="triggerClass()"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 text-muted-foreground"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
        <span [class.text-muted-foreground]="!value()">
          {{ formattedDate() }}
        </span>
      </button>
      <ui-calendar
        [value]="value()"
        (valueChange)="onDateSelect($event)"
        class="border-0 p-0"
      />
    </ui-popover>
  `,
})
export class UiDatePicker {
  readonly value = model<Date | null>(null);
  readonly placeholder = input<string>('Pick a date');
  readonly class = input<string>('');
  protected readonly open = model<boolean>(false);

  protected readonly formattedDate = computed(() => {
    const d = this.value();
    return d
      ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : this.placeholder();
  });

  protected readonly triggerClass = computed(() =>
    cn(
      'inline-flex h-8 w-56 items-center gap-2 rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors hover:bg-muted/50 cursor-pointer',
      this.class(),
    ),
  );

  onDateSelect(date: Date | null) {
    this.value.set(date);
    this.open.set(false);
  }
}
