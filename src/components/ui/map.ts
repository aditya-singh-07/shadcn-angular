import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-map',
  standalone: true,
  template: `
    <div data-slot="map" [class]="computedClass()">
      <svg
        viewBox="0 0 600 320"
        preserveAspectRatio="xMidYMid slice"
        class="size-full transition-transform duration-200"
        [style.transform]="'scale(' + scaleFactor() + ')'"
        aria-hidden="true"
      >
        <defs>
          <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.7" />
          </pattern>
        </defs>
        <rect width="600" height="320" fill="url(#map-grid)" />
        <!-- Parks -->
        <rect x="70" y="40" width="90" height="55" rx="8" fill="var(--chart-2)" fill-opacity="0.12" />
        <rect x="380" y="190" width="110" height="65" rx="10" fill="var(--chart-2)" fill-opacity="0.12" />
        <!-- River -->
        <path d="M -20 185 Q 140 130 280 180 T 620 155" fill="none" stroke="var(--chart-1)" stroke-opacity="0.28" stroke-width="14" stroke-linecap="round" />
        <!-- Roads -->
        <path d="M 0 90 L 600 115" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.22" stroke-width="3" />
        <path d="M 210 0 Q 230 160 195 320" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.24" stroke-width="3.5" />
        <path d="M 420 0 L 390 320" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.18" stroke-width="2.5" />
      </svg>

      <div class="absolute inset-0">
        <ng-content />
      </div>

      <!-- Zoom controls -->
      <div class="absolute top-3 right-3 z-10 flex flex-col overflow-hidden rounded-lg border bg-background/95 shadow-sm backdrop-blur-xs">
        <button
          type="button"
          (click)="zoomIn()"
          aria-label="Zoom in"
          class="flex size-7 items-center justify-center border-b text-xs font-medium hover:bg-muted cursor-pointer"
        >+</button>
        <button
          type="button"
          (click)="zoomOut()"
          aria-label="Zoom out"
          class="flex size-7 items-center justify-center text-xs font-medium hover:bg-muted cursor-pointer"
        >−</button>
      </div>
    </div>
  `,
  host: {
    class: 'block size-full',
  },
})
export class MapComponent {
  readonly center = input<[number, number]>([-0.1276, 51.5072]);
  readonly zoom = model<number>(11);
  readonly class = input<string>('');

  protected readonly scaleFactor = computed(() =>
    Math.min(1.6, Math.max(0.8, 1 + (this.zoom() - 11) * 0.12))
  );

  protected readonly computedClass = computed(() =>
    cn('relative h-80 w-full overflow-hidden rounded-xl border bg-muted/30 text-border', this.class())
  );

  zoomIn(): void {
    this.zoom.update((z) => Math.min(16, z + 1));
  }

  zoomOut(): void {
    this.zoom.update((z) => Math.max(8, z - 1));
  }
}
