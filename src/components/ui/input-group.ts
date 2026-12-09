import { Component, Directive, computed, input } from '@angular/core';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { buttonVariants, type ButtonVariants } from './button';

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
      'group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none has-[input:disabled,textarea:disabled]:bg-input/50 has-[input:disabled,textarea:disabled]:opacity-50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[textarea]:h-auto focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30 dark:has-[input:disabled,textarea:disabled]:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40',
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
  readonly align = input<'inline-start' | 'inline-end' | 'block-start' | 'block-end'>('inline-start');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => {
    const alignClasses: Record<'inline-start' | 'inline-end' | 'block-start' | 'block-end', string> = {
      'inline-start': 'order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]',
      'inline-end': 'order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]',
      'block-start': 'order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2',
      'block-end': 'order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2',
    };
    return cn(
      "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
      alignClasses[this.align()],
      this.class()
    );
  });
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
      'h-full w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-2.5 py-1 text-base md:text-sm shadow-none ring-0 outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-transparent disabled:opacity-50 aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent',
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

const inputGroupButtonVariants = cva('flex items-center gap-2 text-sm shadow-none', {
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
      sm: '',
      'icon-xs': 'size-6 rounded-[calc(var(--radius)-3px)] p-0',
      'icon-sm': 'size-8 p-0',
    },
  },
  defaultVariants: { size: 'xs' },
});

@Component({
  selector: 'button[uiInputGroupButton], ui-input-group-button',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'input-group-button',
    '[attr.type]': 'type()',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class InputGroupButtonComponent {
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly variant = input<ButtonVariants['variant']>('ghost');
  readonly size = input<'xs' | 'sm' | 'icon-xs' | 'icon-sm'>('xs');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: undefined }), inputGroupButtonVariants({ size: this.size() }), this.class()),
  );
}

@Directive({
  selector: 'textarea[uiInputGroupTextarea], [uiInputGroupTextarea]',
  standalone: true,
  host: {
    'data-slot': 'input-group-control',
    '[class]': 'computedClass()',
  },
})
export class InputGroupTextareaDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex field-sizing-content min-h-16 w-full flex-1 resize-none rounded-none border-0 bg-transparent px-2.5 py-2 text-base md:text-sm placeholder:text-muted-foreground shadow-none ring-0 outline-none focus-visible:ring-0 aria-invalid:ring-0 disabled:bg-transparent dark:bg-transparent dark:disabled:bg-transparent',
      this.class(),
    ),
  );
}
