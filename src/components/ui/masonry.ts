import {
  Component,
  Directive,
  ElementRef,
  OnDestroy,
  ViewChild,
  afterNextRender,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

export type MasonryColumns = number | Record<number, number>;

function resolveColumns(
  width: number,
  gap: number,
  columns: MasonryColumns,
  columnWidth: number | undefined,
  maxColumns: number
): number {
  if (columnWidth) {
    const count = Math.floor((width + gap) / (columnWidth + gap));
    return Math.min(Math.max(count, 1), maxColumns);
  }
  if (typeof columns === 'number') return Math.max(columns, 1);
  let count = 1;
  for (const [minWidth, value] of Object.entries(columns)
    .map(([k, v]) => [Number(k), v] as const)
    .sort((a, b) => a[0] - b[0])) {
    if (width >= minWidth) count = value;
  }
  return Math.max(count, 1);
}

@Component({
  selector: 'ui-masonry',
  standalone: true,
  template: `
    <div
      #rootEl
      data-slot="masonry"
      [class]="computedClass()"
      [style.height.px]="totalHeight()"
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block w-full',
  },
})
export class MasonryComponent implements OnDestroy {
  @ViewChild('rootEl', { static: true }) rootEl!: ElementRef<HTMLElement>;

  readonly columns = input<MasonryColumns>({ 0: 2, 640: 3, 1024: 4 });
  readonly columnWidth = input<number | undefined>(undefined);
  readonly maxColumns = input<number>(Infinity);
  readonly gap = input<number>(16);
  readonly ordering = input<'balanced' | 'sequential'>('balanced');
  readonly class = input<string>('');
  readonly endReached = output<void>();

  protected readonly totalHeight = signal<number>(0);

  private rootObserver: ResizeObserver | null = null;
  private itemObserver: ResizeObserver | null = null;
  private mutationObserver: MutationObserver | null = null;

  protected readonly computedClass = computed(() =>
    cn('relative w-full', this.class())
  );

  constructor() {
    afterNextRender(() => {
      const root = this.rootEl.nativeElement;
      if (typeof ResizeObserver !== 'undefined') {
        this.rootObserver = new ResizeObserver(() => this.layout());
        this.rootObserver.observe(root);
        this.itemObserver = new ResizeObserver(() => this.layout());
        this.observeChildren();
      }
      if (typeof MutationObserver !== 'undefined') {
        this.mutationObserver = new MutationObserver(() => {
          this.observeChildren();
          this.layout();
        });
        this.mutationObserver.observe(root, { childList: true });
      }
      this.layout();
    });

    effect(
      () => {
        this.columns();
        this.columnWidth();
        this.maxColumns();
        this.gap();
        this.ordering();
        this.layout();
      },
      { allowSignalWrites: true }
    );
  }

  private observeChildren(): void {
    if (!this.itemObserver || !this.rootEl) return;
    this.itemObserver.disconnect();
    const children = Array.from(this.rootEl.nativeElement.children) as HTMLElement[];
    for (const child of children) {
      this.itemObserver.observe(child);
    }
  }

  layout(): void {
    const root = this.rootEl?.nativeElement;
    if (!root) return;
    const width = root.clientWidth;
    if (!width) return;

    const gap = this.gap();
    const count = resolveColumns(width, gap, this.columns(), this.columnWidth(), this.maxColumns());
    const colWidth = (width - gap * (count - 1)) / count;
    const rtl = typeof getComputedStyle !== 'undefined' && getComputedStyle(root).direction === 'rtl';
    const children = Array.from(root.children) as HTMLElement[];

    // First pass: set width so intrinsic height (e.g. aspect-ratio images) is accurate
    for (const child of children) {
      child.style.position = 'absolute';
      child.style.top = '0px';
      child.style.left = '0px';
      child.style.width = `${colWidth}px`;
      child.style.margin = '0';
    }

    const offsets = Array.from({ length: count }, () => 0);
    children.forEach((child, idx) => {
      const col =
        this.ordering() === 'sequential'
          ? idx % count
          : offsets.indexOf(Math.min(...offsets));
      const x = col * (colWidth + gap);
      const posX = rtl ? width - colWidth - x : x;
      const posY = offsets[col];
      child.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
      child.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
      const h = child.getBoundingClientRect().height;
      offsets[col] += h + gap;
    });

    this.totalHeight.set(Math.max(0, Math.max(...offsets) - gap));
  }

  ngOnDestroy(): void {
    this.rootObserver?.disconnect();
    this.itemObserver?.disconnect();
    this.mutationObserver?.disconnect();
  }
}

@Directive({
  selector: '[uiMasonry]',
  standalone: true,
  host: {
    'data-slot': 'masonry',
    '[class]': 'computedClass()',
    '[style.column-count]': 'resolvedColumns()',
    '[style.column-gap]': 'resolvedGap()',
  },
})
export class MasonryDirective {
  readonly columns = input<MasonryColumns>(3);
  readonly gap = input<string | number>('0.75rem');
  readonly class = input<string>('');

  protected readonly resolvedColumns = computed(() => {
    const c = this.columns();
    if (typeof c === 'number') return c;
    const vals = Object.values(c);
    return vals[vals.length - 1] ?? 3;
  });

  protected readonly resolvedGap = computed(() => {
    const g = this.gap();
    return typeof g === 'number' ? `${g}px` : g;
  });

  protected readonly computedClass = computed(() =>
    cn('block w-full [&>*]:mb-3 [&>*]:break-inside-avoid', this.class())
  );
}
