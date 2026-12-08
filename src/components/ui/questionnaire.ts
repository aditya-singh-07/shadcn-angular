import { Component, computed, input, model, output, signal } from '@angular/core';
import { cn } from '@/lib/utils';

export interface QuestionnaireQuestion {
  id: string;
  prompt: string;
  options: string[];
}

@Component({
  selector: 'ui-questionnaire',
  standalone: true,
  template: `
    <div data-slot="questionnaire" [class]="computedClass()">
      @if (questions().length) {
        @let q = questions()[step()];
        <div class="flex items-center justify-between text-xs text-muted-foreground">
          <span>Question {{ step() + 1 }} of {{ questions().length }}</span>
          <span>{{ Math.round(((step() + 1) / questions().length) * 100) }}%</span>
        </div>
        <div class="mt-2 text-sm font-medium">{{ q.prompt }}</div>
        <div class="mt-3 space-y-1.5">
          @for (opt of q.options; track opt) {
            <button
              type="button"
              (click)="selectOption(q.id, opt)"
              [class]="
                'flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors ' +
                (answers()[q.id] === opt
                  ? 'border-primary bg-primary/5 font-medium'
                  : 'border-border hover:bg-muted')
              "
            >
              <span>{{ opt }}</span>
            </button>
          }
        </div>
        <div class="mt-4 flex items-center justify-between">
          <button
            type="button"
            (click)="step.set(Math.max(0, step() - 1))"
            [disabled]="step() === 0"
            class="inline-flex h-7 items-center rounded-lg border px-2.5 text-xs font-medium hover:bg-muted disabled:opacity-40 cursor-pointer"
          >
            Back
          </button>
          @if (step() < questions().length - 1) {
            <button
              type="button"
              (click)="step.set(step() + 1)"
              class="inline-flex h-7 items-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >
              Next
            </button>
          } @else {
            <button
              type="button"
              (click)="completed.emit(answers())"
              class="inline-flex h-7 items-center rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >
              Submit
            </button>
          }
        </div>
      }
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class QuestionnaireComponent {
  readonly questions = input<QuestionnaireQuestion[]>([]);
  readonly answers = model<Record<string, string>>({});
  readonly class = input<string>('');
  readonly completed = output<Record<string, string>>();

  protected readonly Math = Math;
  protected readonly step = signal(0);

  protected readonly computedClass = computed(() =>
    cn('rounded-xl border bg-card p-4 text-card-foreground', this.class())
  );

  selectOption(qId: string, option: string): void {
    this.answers.update((prev) => ({ ...prev, [qId]: option }));
  }
}
