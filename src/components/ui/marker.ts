import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-marker',
  standalone: true,
  template: `
    <div
      data-slot="marker"
      [class]="computedClass()"
      [style.left.%]="x()"
      [style.top.%]="y()"
    >
      <span class="relative flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md ring-2 ring-background">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-3.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>
      </span>
      @if (label()) {
        <span class="mt-1 rounded bg-popover px-1.5 py-0.5 text-[10px] font-medium text-popover-foreground shadow-xs ring-1 ring-border">
          {{ label() }}
        </span>
      }
    </div>
  `,
})
export class MarkerComponent {
  readonly x = input<number>(50);
  readonly y = input<number>(50);
  readonly label = input<string>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center', this.class())
  );
}
