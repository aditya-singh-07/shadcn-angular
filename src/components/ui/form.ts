import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-form-item, [uiFormItem]',
  standalone: true,
  host: {
    'data-slot': 'form-item',
    '[class]': 'computedClass()',
  },
})
export class FormItemDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('grid gap-2', this.class()));
}

@Directive({
  selector: 'label[uiFormLabel], ui-form-label',
  standalone: true,
  host: {
    'data-slot': 'form-label',
    '[attr.data-error]': 'error() ? "true" : null',
    '[class]': 'computedClass()',
  },
})
export class FormLabelDirective {
  readonly error = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex items-center gap-2 text-sm leading-none font-medium select-none data-[error=true]:text-destructive',
      this.class()
    )
  );
}

@Directive({
  selector: 'p[uiFormDescription], ui-form-description',
  standalone: true,
  host: {
    'data-slot': 'form-description',
    '[class]': 'computedClass()',
  },
})
export class FormDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.class())
  );
}

@Directive({
  selector: 'p[uiFormMessage], ui-form-message',
  standalone: true,
  host: {
    'data-slot': 'form-message',
    role: 'alert',
    '[class]': 'computedClass()',
  },
})
export class FormMessageDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm text-destructive', this.class())
  );
}
