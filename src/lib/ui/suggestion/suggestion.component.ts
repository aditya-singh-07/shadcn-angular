import { Component, computed, input, output } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-suggestions',
  standalone: true,
  template: `
    <div [class]="computedClass()">
      @for (item of items(); track item) {
        <button
          type="button"
          (click)="select.emit(item)"
          class="inline-flex h-8 items-center rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted cursor-pointer"
        >
          {{ item }}
        </button>
      }
    </div>
  `,
})
export class UiSuggestions {
  readonly items = input<string[]>([]);
  readonly class = input<string>('');
  readonly select = output<string>();

  protected readonly computedClass = computed(() =>
    cn('flex flex-wrap items-center gap-2', this.class()),
  );
}
