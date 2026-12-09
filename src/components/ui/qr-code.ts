import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-qr-code',
  standalone: true,
  template: `
    <div data-slot="qr-code" [class]="computedClass()">
      <svg
        [attr.width]="size()"
        [attr.height]="size()"
        viewBox="-2 -2 25 25"
        shape-rendering="crispEdges"
        [attr.aria-label]="'QR code for ' + value()"
        class="block rounded-md"
      >
        <rect x="-2" y="-2" width="25" height="25" fill="white" />
        @for (cell of cells(); track $index) {
          <rect [attr.x]="cell.x" [attr.y]="cell.y" width="1" height="1" fill="black" />
        }
      </svg>
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class QrCodeComponent {
  readonly value = input<string>('https://shadcnuikit.com');
  readonly size = input<number>(180);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn('inline-flex overflow-hidden rounded-lg border bg-white p-1.5 shadow-2xs', this.class())
  );

  protected readonly cells = computed(() => {
    const str = this.value() || 'qr';
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const grid: { x: number; y: number }[] = [];
    const isFinder = (x: number, y: number) =>
      (x < 7 && y < 7) || (x >= 14 && y < 7) || (x < 7 && y >= 14);

    const drawFinder = (ox: number, oy: number) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || x === 6 || y === 0 || y === 6;
          const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (border || inner) grid.push({ x: ox + x, y: oy + y });
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(14, 0);
    drawFinder(0, 14);

    for (let y = 0; y < 21; y++) {
      for (let x = 0; x < 21; x++) {
        if (isFinder(x, y)) continue;
        hash = Math.imul(hash ^ (x * 31 + y * 17), 16777619);
        if ((hash >>> 0) % 2 === 0) {
          grid.push({ x, y });
        }
      }
    }
    return grid;
  });
}
