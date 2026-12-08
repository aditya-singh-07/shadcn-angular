import { Component, computed, input, model } from '@angular/core';
import { cn } from '@lib/utils';

export interface StepItem {
  title: string;
  description?: string;
}

@Component({
  selector: 'ui-stepper',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      @for (step of steps(); track $index; let last = $last) {
        <div class="flex flex-1 items-center gap-2">
          <button
            type="button"
            (click)="activeStep.set($index)"
            class="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              class="flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-colors"
              [class.border-primary]="$index <= activeStep()"
              [class.bg-primary]="$index <= activeStep()"
              [class.text-primary-foreground]="$index <= activeStep()"
              [class.border-border]="$index > activeStep()"
              [class.text-muted-foreground]="$index > activeStep()"
            >
              @if ($index < activeStep()) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5"><path d="M20 6 9 17l-5-5"/></svg>
              } @else {
                {{ $index + 1 }}
              }
            </span>
            <div class="grid gap-0.5">
              <div class="text-sm font-medium leading-none">{{ step.title }}</div>
              @if (step.description) {
                <div class="text-xs text-muted-foreground">{{ step.description }}</div>
              }
            </div>
          </button>
          @if (!last) {
            <div
              class="h-px flex-1 transition-colors"
              [class.bg-primary]="$index < activeStep()"
              [class.bg-border]="$index >= activeStep()"
            ></div>
          }
        </div>
      }
    </div>
  `,
})
export class UiStepper {
  readonly steps = input<StepItem[]>([]);
  readonly activeStep = model<number>(0);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex w-full items-center gap-3', this.class()),
  );
}
