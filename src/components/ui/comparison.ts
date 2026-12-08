import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-comparison',
  standalone: true,
  template: `
    <div
      data-slot="comparison"
      [class]="computedClass()"
      (pointerdown)="startDrag($event)"
    >
      <div class="size-full">
        <ng-content select="[slot=after]" />
      </div>
      <div
        class="pointer-events-none absolute inset-0 overflow-hidden"
        [style.clip-path]="'inset(0 ' + (100 - position()) + '% 0 0)'"
      >
        <ng-content select="[slot=before]" />
      </div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 w-0.5 bg-background shadow-sm"
        [style.left.%]="position()"
      >
        <div class="absolute top-1/2 left-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background text-foreground shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/></svg>
        </div>
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ComparisonComponent {
  readonly position = model<number>(50);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'relative h-44 w-full cursor-ew-resize overflow-hidden rounded-xl border select-none touch-none',
      this.class()
    )
  );

  startDrag(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const update = (ev: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      this.position.set(Math.round(Math.min(100, Math.max(0, pct))));
    };
    update(event);
    const onMove = (ev: PointerEvent) => update(ev);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
}
