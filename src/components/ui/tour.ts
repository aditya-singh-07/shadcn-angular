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
          <span class="text-[11px] font-medium text-muted-foreground">
            Step {{ activeStep() + 1 }} of {{ steps().length }}
          </span>
          <button
            type="button"
            (click)="open.set(false); finish.emit()"
            class="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >Skip</button>
        </div>
        <div class="mt-1.5 text-sm font-semibold">{{ s.title }}</div>
        <p class="mt-1 text-xs text-muted-foreground">{{ s.description }}</p>
        <div class="mt-3 flex items-center justify-end gap-1.5">
          <button
            type="button"
            (click)="activeStep.set(Math.max(0, activeStep() - 1))"
            [disabled]="activeStep() === 0"
            class="inline-flex h-7 items-center rounded-lg border px-2.5 text-xs font-medium hover:bg-muted disabled:opacity-40 cursor-pointer"
          >Back</button>
          @if (activeStep() < steps().length - 1) {
            <button
              type="button"
              (click)="activeStep.set(activeStep() + 1)"
              class="inline-flex h-7 items-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >Next</button>
          } @else {
            <button
              type="button"
              (click)="open.set(false); finish.emit()"
              class="inline-flex h-7 items-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >Done</button>
          }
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
      'w-full max-w-xs rounded-xl border bg-popover p-3.5 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 duration-150',
      this.class()
    )
  );
}
