import { Component, Directive, computed, input, output } from '@angular/core';
import { cn } from '@/lib/utils';
import { buttonVariants, type ButtonVariants } from './button';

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
    cn('flex w-full flex-nowrap items-center gap-2 overflow-x-auto [scrollbar-width:none]', this.class())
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
  readonly variant = input<ButtonVariants['variant']>('outline');
  readonly size = input<ButtonVariants['size']>('sm');
  readonly class = input<string>('');
  readonly select = output<string>();

  protected readonly computedClass = computed(() =>
    cn(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      'shrink-0 cursor-pointer rounded-full px-4',
      this.class(),
    ),
  );
}
