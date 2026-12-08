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
    '[attr.data-spacing]': 'spacing()',
    '[attr.data-orientation]': 'orientation()',
    '[style.--gap]': 'spacing()',
    '[class]': 'computedClass()',
  },
})
export class ToggleGroupDirective {
  readonly type = input<'single' | 'multiple'>('single');
  readonly multiple = input<boolean | undefined>(undefined);
  readonly value = model<string | string[] | undefined>(undefined);
  readonly variant = input<ToggleVariants['variant']>('default');
  readonly size = input<ToggleVariants['size']>('default');
  readonly spacing = input<number>(2);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/toggle-group flex w-fit flex-row items-center gap-(--spacing(var(--gap))) rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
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
    if ((this.multiple() ?? this.type() === 'multiple')) {
      const arr = Array.isArray(current) ? current : current ? [current] : [];
      this.value.set(
        arr.includes(itemVal) ? arr.filter((v) => v !== itemVal) : [...arr, itemVal]
      );
    } else {
      const str = Array.isArray(current) ? (current[0] ?? '') : (current ?? '');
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
      'shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t',
      this.class()
    )
  );

  onClick(): void {
    if (!this.disabled()) {
      this.group.toggle(this.value());
    }
  }
}
