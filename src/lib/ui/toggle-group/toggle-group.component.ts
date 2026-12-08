import { Component, computed, inject, input, model } from '@angular/core';
import { cn } from '@lib/utils';
import { toggleVariants, type ToggleSize, type ToggleVariant } from '@ui/toggle/toggle.component';

@Component({
  selector: 'ui-toggle-group',
  standalone: true,
  template: `<ng-content />`,
  host: {
    role: 'group',
    '[attr.data-slot]': '"toggle-group"',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class UiToggleGroup {
  readonly type = input<'single' | 'multiple'>('single');
  readonly variant = input<ToggleVariant>('outline');
  readonly size = input<ToggleSize>('default');
  readonly value = model<string | string[]>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/toggle-group inline-flex w-fit items-center rounded-lg data-[variant=outline]:shadow-xs',
      this.class(),
    ),
  );

  isSelected(itemValue: string): boolean {
    const current = this.value();
    return Array.isArray(current) ? current.includes(itemValue) : current === itemValue;
  }

  toggleItem(itemValue: string) {
    if (this.type() === 'multiple') {
      const current = Array.isArray(this.value()) ? (this.value() as string[]) : [];
      const next = current.includes(itemValue)
        ? current.filter((v) => v !== itemValue)
        : [...current, itemValue];
      this.value.set(next);
    } else {
      this.value.set(this.value() === itemValue ? '' : itemValue);
    }
  }
}

@Component({
  selector: 'button[uiToggleGroupItem]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"toggle-group-item"',
    '[attr.aria-pressed]': 'isSelected()',
    '[attr.data-pressed]': 'isSelected() ? "" : null',
    '[class]': 'computedClass()',
    '(click)': 'onClick()',
  },
})
export class UiToggleGroupItem {
  private readonly group = inject(UiToggleGroup);
  readonly value = input.required<string>();
  readonly class = input<string>('');

  protected readonly isSelected = computed(() => this.group.isSelected(this.value()));

  protected readonly computedClass = computed(() =>
    cn(
      toggleVariants({ variant: this.group.variant(), size: this.group.size() }),
      'rounded-none first:rounded-l-lg last:rounded-r-lg focus:z-10 -ml-px first:ml-0',
      this.isSelected() && 'bg-muted text-foreground',
      this.class(),
    ),
  );

  onClick() {
    this.group.toggleItem(this.value());
  }
}
