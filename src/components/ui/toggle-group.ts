import {
  Component,
  Directive,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { cn } from '@/lib/utils';
import { toggleVariants, type ToggleVariants } from './toggle';

@Directive({
  selector: 'ui-toggle-group, [uiToggleGroup]',
  standalone: true,
  host: {
    'data-slot': 'toggle-group',
    role: 'group',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class ToggleGroupDirective {
  readonly type = input<'single' | 'multiple'>('single');
  readonly value = model<string | string[]>('');
  readonly variant = input<ToggleVariants['variant']>('default');
  readonly size = input<ToggleVariants['size']>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/toggle-group flex w-fit flex-row items-center gap-0 rounded-lg data-[variant=outline]:shadow-xs',
      this.class()
    )
  );

  isSelected(itemVal: string): boolean {
    const val = this.value();
    return Array.isArray(val) ? val.includes(itemVal) : val === itemVal;
  }

  toggle(itemVal: string): void {
    if (this.disabled()) return;
    const current = this.value();
    if (this.type() === 'multiple') {
      const arr = Array.isArray(current) ? current : current ? [current] : [];
      this.value.set(
        arr.includes(itemVal) ? arr.filter((v) => v !== itemVal) : [...arr, itemVal]
      );
    } else {
      const str = Array.isArray(current) ? (current[0] ?? '') : current;
      this.value.set(str === itemVal ? '' : itemVal);
    }
  }
}

@Component({
  selector: 'button[uiToggleGroupItem], ui-toggle-group-item',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'toggle-group-item',
    type: 'button',
    '[attr.aria-pressed]': 'isSelected()',
    '[attr.data-state]': 'isSelected() ? "on" : "off"',
    '[disabled]': 'group.disabled() || disabled()',
    '[class]': 'computedClass()',
    '(click)': 'onClick()',
  },
})
export class ToggleGroupItemComponent {
  protected readonly group = inject(ToggleGroupDirective);
  readonly value = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly isSelected = computed(() =>
    this.group.isSelected(this.value())
  );

  protected readonly computedClass = computed(() =>
    cn(
      toggleVariants({ variant: this.group.variant(), size: this.group.size() }),
      'w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10 first:rounded-l-lg last:rounded-r-lg rounded-none',
      this.group.variant() === 'outline' && 'border-l-0 first:border-l',
      this.class()
    )
  );

  onClick(): void {
    if (!this.disabled()) {
      this.group.toggle(this.value());
    }
  }
}
