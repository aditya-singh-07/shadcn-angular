import { Component, computed, inject, input } from '@angular/core';
import { cn } from '@/lib/utils';

/** Root. `value`/`max`. Renders built-in track+indicator unless you compose them. */
@Component({
  selector: 'ui-progress',
  standalone: true,
  template: `
    <div data-slot="progress" [class]="computedClass()">
      <ng-content />
      <div
        data-slot="progress-track"
        class="relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted"
      >
        <div
          data-slot="progress-indicator"
          class="h-full bg-primary transition-all"
          [style.width.%]="clampedValue()"
        ></div>
      </div>
    </div>
  `,
  host: {
    role: 'progressbar',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'value()',
    class: 'contents',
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

  protected readonly computedClass = computed(() => cn('flex flex-wrap gap-3', this.class()));
}

/** Compose your own progress parts. */
@Component({
  selector: 'ui-progress-track',
  standalone: true,
  template: `<div data-slot="progress-track" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class ProgressTrackComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted', this.class()),
  );
}

@Component({
  selector: 'ui-progress-indicator',
  standalone: true,
  template: `<div data-slot="progress-indicator" [class]="computedClass()" [style.width.%]="value()"></div>`,
  host: { class: 'contents' },
})
export class ProgressIndicatorComponent {
  readonly value = input<number>(0);
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('h-full bg-primary transition-all', this.class()));
}

@Component({
  selector: 'ui-progress-label',
  standalone: true,
  template: `<label data-slot="progress-label" [class]="computedClass()"><ng-content /></label>`,
  host: { class: 'contents' },
})
export class ProgressLabelComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('text-sm font-medium', this.class()));
}

@Component({
  selector: 'ui-progress-value',
  standalone: true,
  template: `<span data-slot="progress-value" [class]="computedClass()"><ng-content>{{ autoValue() }}</ng-content></span>`,
  host: { class: 'contents' },
})
export class ProgressValueComponent {
  private readonly parent = inject(ProgressComponent, { optional: true });
  readonly class = input<string>('');
  protected readonly autoValue = computed(() => {
    if (!this.parent) return '';
    const m = this.parent.max() || 100;
    const pct = Math.round(Math.min(100, Math.max(0, (this.parent.value() / m) * 100)));
    return `${pct}%`;
  });
  protected readonly computedClass = computed(() =>
    cn('ml-auto text-sm text-muted-foreground tabular-nums', this.class()),
  );
}
