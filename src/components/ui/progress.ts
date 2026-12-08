import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-progress',
  standalone: true,
  template: `
    <div
      data-slot="progress-track"
      class="relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted"
    >
      <div
        data-slot="progress-indicator"
        class="h-full bg-primary transition-all duration-300"
        [style.width.%]="clampedValue()"
      ></div>
    </div>
  `,
  host: {
    'data-slot': 'progress',
    role: 'progressbar',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'value()',
    '[class]': 'computedClass()',
  },
})
export class ProgressComponent {
  readonly value = input<number>(0);
  readonly max = input<number>(100);
  readonly class = input<string>('');

  protected readonly clampedValue = computed(() => {
    const m = this.max() || 100;
    return Math.min(100, Math.max(0, (this.value() / m) * 100));
  });

  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col gap-2', this.class())
  );
}
