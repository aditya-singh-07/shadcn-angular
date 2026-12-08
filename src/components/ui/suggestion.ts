import { Component, Directive, computed, input, output } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-suggestions, [uiSuggestions]',
  standalone: true,
  host: {
    'data-slot': 'suggestions',
    '[class]': 'computedClass()',
  },
})
export class SuggestionsDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-wrap items-center gap-2 overflow-x-auto', this.class())
  );
}

@Component({
  selector: 'button[uiSuggestion], ui-suggestion',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'suggestion',
    type: 'button',
    '[class]': 'computedClass()',
    '(click)': 'select.emit(suggestion() || "")',
  },
})
export class SuggestionComponent {
  readonly suggestion = input<string>('');
  readonly class = input<string>('');
  readonly select = output<string>();

  protected readonly computedClass = computed(() =>
    cn(
      'inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none dark:border-input dark:bg-input/30 dark:hover:bg-input/50 cursor-pointer',
      this.class()
    )
  );
}
