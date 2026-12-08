import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-field-group, [uiFieldGroup]',
  standalone: true,
  template: `<ng-content />`,
  host: { 'data-slot': 'field-group', '[class]': 'computedClass()' },
})
export class UiFieldGroup {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/field-group flex w-full flex-col gap-5', this.class()),
  );
}

@Component({
  selector: 'ui-field, [uiField]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'group',
    'data-slot': 'field',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-invalid]': 'invalid() || null',
    '[class]': 'computedClass()',
  },
})
export class UiField {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly invalid = input<boolean>(false);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/field flex w-full gap-2 data-[invalid=true]:text-destructive',
      this.orientation() === 'vertical' ? 'flex-col' : 'flex-row items-center justify-between',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-field-label, label[uiFieldLabel]',
  standalone: true,
  template: `<ng-content />`,
  host: { 'data-slot': 'field-label', '[class]': 'computedClass()' },
})
export class UiFieldLabel {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex w-fit items-center gap-2 text-sm leading-snug font-medium', this.class()),
  );
}

@Component({
  selector: 'ui-field-description, [uiFieldDescription]',
  standalone: true,
  template: `<ng-content />`,
  host: { 'data-slot': 'field-description', '[class]': 'computedClass()' },
})
export class UiFieldDescription {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm leading-normal font-normal text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-field-error, [uiFieldError]',
  standalone: true,
  template: `<ng-content />`,
  host: { role: 'alert', 'data-slot': 'field-error', '[class]': 'computedClass()' },
})
export class UiFieldError {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('text-sm font-normal text-destructive', this.class()),
  );
}
