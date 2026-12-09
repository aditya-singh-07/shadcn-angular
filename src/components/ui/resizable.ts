import { Component, computed, input, model } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-resizable',
  standalone: true,
  template: `
    <div
      data-slot="resizable-panel-group"
      [class]="computedClass()"
    >
      <div
        data-slot="resizable-panel"
        class="overflow-auto"
        [style.flex-basis.%]="ratio()"
      >
        <ng-content select="[slot=start]" />
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        tabindex="0"
        data-slot="resizable-handle"
        (pointerdown)="startDrag($event)"
        class="relative flex w-px shrink-0 cursor-col-resize items-center justify-center bg-border select-none after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden hover:bg-primary/60"
      >
        @if (withHandle()) {
          <div class="z-10 flex h-4 w-3 items-center justify-center rounded-xs border bg-border">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-2.5"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          </div>
        }
      </div>
      <div
        data-slot="resizable-panel"
        class="flex-1 overflow-auto"
      >
        <ng-content select="[slot=end]" />
      </div>
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class ResizableComponent {
  readonly ratio = model<number>(50);
  readonly minRatio = input<number>(20);
  readonly maxRatio = input<number>(80);
  readonly withHandle = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('flex h-full w-full overflow-hidden rounded-lg border', this.class())
  );

  startDrag(event: PointerEvent): void {
    const handle = event.currentTarget as HTMLElement;
    const container = handle.parentElement;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const onMove = (ev: PointerEvent) => {
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(this.maxRatio(), Math.max(this.minRatio(), pct));
      this.ratio.set(Math.round(clamped));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
}
