import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-input-group, [uiInputGroup]',
  standalone: true,
  host: {
    'data-slot': 'input-group',
    role: 'group',
    '[class]': 'computedClass()',
  },
})
export class InputGroupDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-[textarea]:h-auto dark:bg-input/30',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-input-group-addon, [uiInputGroupAddon]',
  standalone: true,
  host: {
    'data-slot': 'input-group-addon',
    '[attr.data-align]': 'align()',
    '[class]': 'computedClass()',
  },
})
export class InputGroupAddonDirective {
  readonly align = input<'inline-start' | 'inline-end'>('inline-start');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "flex h-auto items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none [&>svg:not([class*='size-'])]:size-4",
      this.align() === 'inline-start' ? 'order-first pl-2.5' : 'order-last pr-2.5',
      this.class()
    )
  );
}

@Directive({
  selector: 'input[uiInputGroupInput]',
  standalone: true,
  host: {
    'data-slot': 'input-group-control',
    '[class]': 'computedClass()',
  },
})
export class InputGroupInputDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'h-full w-full flex-1 rounded-none border-0 bg-transparent px-2.5 py-1 text-sm shadow-none ring-0 outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50',
      this.class()
    )
  );
}

@Directive({
  selector: 'span[uiInputGroupText], [uiInputGroupText]',
  standalone: true,
  host: {
    'data-slot': 'input-group-text',
    '[class]': 'computedClass()',
  },
})
export class InputGroupTextDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.class()
    )
  );
}
