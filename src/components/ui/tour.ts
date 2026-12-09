import { Component, computed, input, model, output } from '@angular/core';
import { cn } from '@/lib/utils';

export interface TourStep {
  title: string;
  description: string;
}

@Component({
  selector: 'ui-tour',
  standalone: true,
  template: `
    @if (open() && steps().length) {
      @let s = steps()[activeStep()];
      <div data-slot="tour" [class]="computedClass()">
        <div class="flex items-center justify-between gap-2">
          <div class="text-base font-medium">{{ s.title }}</div>
          <button
            type="button"
            (click)="open.set(false); finish.emit()"
            aria-label="Close tour"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <p class="text-sm text-muted-foreground">{{ s.description }}</p>
        <div class="flex items-center justify-between gap-2 pt-1">
          <div class="flex items-center gap-1.5">
            @for (step of steps(); track $index) {
              <span
                [class]="'size-1.5 rounded-full transition-colors ' + ($index === activeStep() ? 'bg-primary' : 'bg-muted-foreground/30')"
              ></span>
            }
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              (click)="activeStep.set(Math.max(0, activeStep() - 1))"
              [disabled]="activeStep() === 0"
              class="inline-flex h-7 items-center rounded-md border px-2.5 text-xs font-medium hover:bg-muted disabled:opacity-40 cursor-pointer"
            >Back</button>
            @if (activeStep() < steps().length - 1) {
              <button
                type="button"
                (click)="activeStep.set(activeStep() + 1)"
                class="inline-flex h-7 items-center rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
              >Next</button>
            } @else {
              <button
                type="button"
                (click)="open.set(false); finish.emit()"
                class="inline-flex h-7 items-center rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
              >Done</button>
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
export class TourComponent {
  readonly steps = input<TourStep[]>([]);
  readonly activeStep = model<number>(0);
  readonly open = model<boolean>(true);
  readonly class = input<string>('');
  readonly finish = output<void>();
  protected readonly Math = Math;

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full max-w-xs flex-col gap-3 rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 duration-150',
      this.class()
    )
  );
}
