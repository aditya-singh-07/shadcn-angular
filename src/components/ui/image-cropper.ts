import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-image-cropper',
  standalone: true,
  template: `
    <div data-slot="image-cropper" [class]="computedClass()">
      <div class="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg bg-muted">
        <div
          class="flex size-full items-center justify-center transition-transform duration-100"
          [style.transform]="'scale(' + zoom() + ')'"
        >
          <ng-content>
            <div class="flex size-32 items-center justify-center rounded-lg bg-gradient-to-br from-primary/30 to-info/30 text-xs font-medium">
              Preview Image
            </div>
          </ng-content>
        </div>
        <div class="pointer-events-none absolute inset-4 rounded-md border-2 border-dashed border-primary/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.25)]"></div>
      </div>
      <div class="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span>Zoom</span>
        <input
          type="range"
          min="1"
          max="2.5"
          step="0.05"
          [value]="zoom()"
          (input)="zoom.set(+$any($event.target).value)"
          class="flex-1 accent-primary cursor-pointer"
          aria-label="Zoom"
        />
        <span class="tabular-nums">{{ zoom().toFixed(2) }}x</span>
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ImageCropperComponent {
  readonly zoom = model<number>(1);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('rounded-xl border bg-card p-3 text-card-foreground', this.class())
  );
}
