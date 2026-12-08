import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-map',
  standalone: true,
  template: `
    <div data-slot="map" [class]="computedClass()">
      <svg viewBox="0 0 400 200" class="size-full text-border" aria-hidden="true">
        <defs>
          <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#map-grid)" />
        <path d="M 0 110 Q 120 70 220 120 T 400 95" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.25" stroke-width="4" />
        <path d="M 130 0 Q 170 90 150 200" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.2" stroke-width="3" />
      </svg>
      <div class="absolute inset-0">
        <ng-content />
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MapComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('relative h-44 w-full overflow-hidden rounded-xl border bg-muted/30', this.class())
  );
}
