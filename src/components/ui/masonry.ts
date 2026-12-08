import {
  Component,
  ElementRef,
  OnDestroy,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

export type MasonryColumns = number | Record<number, number>;

interface Placement { x: number; y: number }

function resolveColumns(
  width: number,
  gap: number,
  columns: MasonryColumns,
  columnWidth: number | undefined,
  maxColumns: number,
): number {
  if (columnWidth) {
    const count = Math.floor((width + gap) / (columnWidth + gap));
    return Math.min(Math.max(count, 1), maxColumns);
  }
  if (typeof columns === 'number') return Math.max(columns, 1);
  let count = 1;
  for (const [minWidth, value] of Object.entries(columns)
    .map(([key, value]) => [Number(key), value] as const)
    .sort((a, b) => a[0] - b[0])) {
    if (width >= minWidth) count = value;
  }
  return Math.max(count, 1);
}

/**
 * Absolute-positioned masonry layout. Wrap each child in a `ui-masonry-item`.
 * Items are measured via a ResizeObserver and placed into the shortest column.
 */
@Component({
  selector: 'ui-masonry',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      role="list"
      data-slot="masonry"
      [attr.data-columns]="count()"
      [class]="computedClass()"
      [style.height.px]="total()"
    >
      <ng-content />
    </div>
  `,
  host: { class: 'contents' },
})
export class MasonryComponent implements OnDestroy {
  readonly columns = input<MasonryColumns>({ 0: 2, 640: 3, 1024: 4 });
  readonly columnWidth = input<number | undefined>(undefined);
  readonly maxColumns = input<number>(Infinity);
  readonly gap = input<number>(16);
  readonly ordering = input<'balanced' | 'sequential'>('balanced');
  readonly class = input<string>('');

  protected readonly width = signal(0);
  protected readonly rtl = signal(false);
  protected readonly heights = signal<Record<string, number>>({});

  protected readonly computedClass = computed(() => cn('relative w-full', this.class()));

  protected readonly count = computed(() =>
    this.width()
      ? resolveColumns(this.width(), this.gap(), this.columns(), this.columnWidth(), this.maxColumns())
      : 1,
  );

  private readonly host = inject(ElementRef<HTMLElement>);
  private widthObserver: ResizeObserver | null = null;
  private itemObserver: ResizeObserver | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      afterNextRender(() => this.attach());
    }
  }

  private get root(): HTMLElement | null {
    return (this.host.nativeElement as HTMLElement).querySelector('[data-slot="masonry"]');
  }

  protected readonly size = computed(() => {
    const w = this.width();
    const c = this.count();
    return w ? (w - this.gap() * (c - 1)) / c : 0;
  });

  protected readonly placements = computed(() => {
    const items = this.items();
    const size = this.size();
    const gap = this.gap();
    const count = this.count();
    const heights = this.heights();
    const rtl = this.rtl();
    const width = this.width();
    const ordering = this.ordering();
    const map = new Map<string, Placement>();
    const offsets = Array.from({ length: count }, () => 0);
    let measured = 0;
    if (!width) return { map, offsets };
    for (const key of items) {
      const height = heights[key];
      if (height === undefined) continue;
      const column = ordering === 'sequential' ? measured % count : offsets.indexOf(Math.min(...offsets));
      const x = column * (size + gap);
      map.set(key, { x: rtl ? width - size - x : x, y: offsets[column] });
      offsets[column] += height + gap;
      measured++;
    }
    return { map, offsets };
  });

  protected readonly total = computed(() => {
    const { offsets } = this.placements();
    return Math.max(0, Math.max(...offsets) - this.gap());
  });

  private readonly items = signal<string[]>([]);

  private attach(): void {
    const root = this.root;
    if (!root) return;
    const sync = () => {
      this.width.set(root.clientWidth);
      this.rtl.set(getComputedStyle(root).direction === 'rtl');
    };
    sync();
    this.widthObserver = new ResizeObserver(sync);
    this.widthObserver.observe(root);

    const itemEls = Array.from(root.querySelectorAll<HTMLElement>('[data-slot="masonry-item"]'));
    this.items.set(itemEls.map((el, i) => el.dataset['key'] ?? String(i)));

    this.itemObserver = new ResizeObserver((entries) => {
      this.heights.update((current) => {
        let next = current;
        for (const entry of entries) {
          const key = (entry.target as HTMLElement).dataset['key'];
          const height = entry.borderBoxSize?.[0]?.blockSize;
          if (!key || height === undefined || current[key] === height) continue;
          if (next === current) next = { ...current };
          next[key] = height;
        }
        return next;
      });
    });
    itemEls.forEach((el) => {
      this.itemObserver!.observe(el);
      const key = el.dataset['key'] ?? String(itemEls.indexOf(el));
      const h = el.getBoundingClientRect().height;
      if (h) this.heights.update((c) => ({ ...c, [key]: h }));
    });
  }

  ngOnDestroy(): void {
    this.widthObserver?.disconnect();
    this.itemObserver?.disconnect();
  }
}

/** A single masonry child. Positioned by the parent `ui-masonry`. */
@Component({
  selector: 'ui-masonry-item',
  standalone: true,
  template: `<div
    role="listitem"
    data-slot="masonry-item"
    [attr.data-key]="key()"
    [class]="computedClass()"
    [style.width.px]="width() || null"
    [style.translate]="translate()"
  ><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MasonryItemComponent {
  readonly key = input<string>('');
  readonly class = input<string>('');
  readonly width = input<number>(0);
  readonly translate = input<string | null>(null);
  protected readonly computedClass = computed(() =>
    cn('absolute top-0 left-0', this.class()),
  );
}
