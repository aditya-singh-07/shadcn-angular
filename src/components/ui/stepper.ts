import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

export interface StepItem {
  title: string;
  description?: string;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
}

@Component({
  selector: 'ui-stepper',
  standalone: true,
  template: `
    <div
      data-slot="stepper"
      [attr.data-orientation]="orientation()"
      [class]="computedClass()"
    >
      @for (step of steps(); track $index) {
        <div
          [class]="
            orientation() === 'vertical'
              ? 'flex flex-col gap-1'
              : 'flex flex-1 items-center gap-3 last:flex-none'
          "
        >
          <button
            type="button"
            [disabled]="step.disabled"
            (click)="selectStep($index, step)"
            class="group flex items-center gap-3 text-left outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
          >
            <div
              [class]="
                'flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors group-focus-visible:ring-3 group-focus-visible:ring-ring/50 ' +
                ($index < activeStep()
                  ? 'border-primary bg-primary text-primary-foreground'
                  : $index === activeStep()
                    ? 'border-primary text-primary ring-3 ring-primary/20'
                    : 'border-border text-muted-foreground')
              "
            >
              @if (step.loading && $index === activeStep()) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              } @else if ($index < activeStep()) {
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="size-4"><path d="M20 6 9 17l-5-5"/></svg>
              } @else {
                {{ $index + 1 }}
              }
            </div>
            <div class="min-w-0">
              <div class="text-sm font-medium leading-tight">{{ step.title }}</div>
              @if (step.description) {
                <div class="text-xs text-muted-foreground">{{ step.description }}</div>
              }
            </div>
          </button>
          @if ($index < steps().length - 1) {
            <div
              [class]="
                (orientation() === 'vertical'
                  ? 'ml-4 h-6 w-px '
                  : 'h-px flex-1 ') +
                ($index < activeStep() ? 'bg-primary' : 'bg-border')
              "
            ></div>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class StepperComponent {
  readonly steps = input<StepItem[]>([]);
  readonly activeStep = model<number>(0);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly interactive = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full',
      this.orientation() === 'vertical' ? 'flex-col gap-1' : 'items-center gap-3',
      this.class()
    )
  );

  selectStep(index: number, step: StepItem): void {
    if (!this.interactive() || step.disabled) return;
    this.activeStep.set(index);
  }
}
