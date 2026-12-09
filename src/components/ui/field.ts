import { Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-field-set, fieldset[uiFieldSet]',
  standalone: true,
  host: {
    'data-slot': 'field-set',
    '[class]': 'computedClass()',
  },
})
export class FieldSetDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex flex-col gap-4', this.class())
  );
}

@Directive({
  selector: 'ui-field-legend, legend[uiFieldLegend]',
  standalone: true,
  host: {
    'data-slot': 'field-legend',
    '[attr.data-variant]': 'variant()',
    '[class]': 'computedClass()',
  },
})
export class FieldLegendDirective {
  readonly variant = input<'legend' | 'label'>('legend');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'mb-1.5 font-medium',
      this.variant() === 'legend' ? 'text-base' : 'text-sm',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-field-group, [uiFieldGroup]',
  standalone: true,
  host: {
    'data-slot': 'field-group',
    '[class]': 'computedClass()',
  },
})
export class FieldGroupDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4', this.class())
  );
}

@Directive({
  selector: 'ui-field, [uiField]',
  standalone: true,
  host: {
    'data-slot': 'field',
    role: 'group',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-invalid]': 'invalid() || null',
    '[class]': 'computedClass()',
  },
})
export class FieldDirective {
  readonly orientation = input<'vertical' | 'horizontal' | 'responsive'>('vertical');
  readonly invalid = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() => {
    const orientMap = {
      vertical: 'flex-col *:w-full [&>.sr-only]:w-auto',
      horizontal: 'flex-row items-center *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
      responsive: 'flex-col *:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
    };
    return cn(
      'group/field flex w-full gap-2 data-[invalid=true]:text-destructive',
      orientMap[this.orientation()],
      this.class()
    );
  });
}

@Directive({
  selector: 'label[uiFieldLabel], ui-field-label',
  standalone: true,
  host: {
    'data-slot': 'field-label',
    '[class]': 'computedClass()',
  },
})
export class FieldLabelDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/field-label flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none group-data-[disabled=true]/field:opacity-50',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-field-description, p[uiFieldDescription]',
  standalone: true,
  host: {
    'data-slot': 'field-description',
    '[class]': 'computedClass()',
  },
})
export class FieldDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-field-error, [uiFieldError]',
  standalone: true,
  host: {
    'data-slot': 'field-error',
    role: 'alert',
    '[class]': 'computedClass()',
  },
})
export class FieldErrorDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm font-normal text-destructive', this.class())
  );
}

@Directive({
  selector: 'ui-field-content, [uiFieldContent]',
  standalone: true,
  host: { 'data-slot': 'field-content', '[class]': 'computedClass()' },
})
export class FieldContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/field-content flex flex-1 flex-col gap-0.5 leading-snug', this.class()),
  );
}

@Directive({
  selector: 'ui-field-title, [uiFieldTitle]',
  standalone: true,
  host: { 'data-slot': 'field-label', '[class]': 'computedClass()' },
})
export class FieldTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50',
      this.class(),
    ),
  );
}
