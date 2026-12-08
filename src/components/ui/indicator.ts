import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-indicator',
  standalone: true,
  template: `
    <span class="relative inline-flex items-center gap-2">
      <ng-content />
      @if (count() !== undefined && count() !== null) {
        <span [class]="pillClass()">
          {{ displayCount() }}
        </span>
      } @else {
        <span [class]="'relative flex ' + dotSizeClass()">
          @if (ping()) {
            <span
              [class]="'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ' + colorClass()"
            ></span>
          }
          <span [class]="'relative inline-flex rounded-full ' + dotSizeClass() + ' ' + colorClass()"></span>
        </span>
      }
      @if (label()) {
        <span class="text-xs font-medium text-muted-foreground">{{ label() }}</span>
      }
    </span>
  `,
})
export class IndicatorComponent {
  readonly variant = input<'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'info'>('success');
  readonly size = input<'sm' | 'default' | 'lg'>('default');
  readonly ping = input<boolean>(true);
  readonly count = input<number | undefined>(undefined);
  readonly max = input<number>(99);
  readonly label = input<string>('');

  protected readonly displayCount = computed(() => {
    const c = this.count();
    if (c === undefined) return '';
    return c > this.max() ? `${this.max()}+` : String(c);
  });

  protected readonly dotSizeClass = computed(() => {
    const s = this.size();
    return s === 'sm' ? 'size-2' : s === 'lg' ? 'size-3' : 'size-2.5';
  });

  protected readonly colorClass = computed(() => {
    const v = this.variant();
    if (v === 'success') return 'bg-success';
    if (v === 'warning') return 'bg-warning';
    if (v === 'destructive') return 'bg-destructive';
    if (v === 'info') return 'bg-info';
    if (v === 'secondary') return 'bg-muted-foreground';
    return 'bg-primary';
  });

  protected readonly pillClass = computed(() => {
    const v = this.variant();
    const s = this.size();
    const tone =
      v === 'success'
        ? 'bg-success text-black'
        : v === 'warning'
          ? 'bg-warning text-black'
          : v === 'destructive'
            ? 'bg-destructive text-white'
            : v === 'info'
              ? 'bg-info text-white'
              : v === 'secondary'
                ? 'bg-muted-foreground text-background'
                : 'bg-primary text-primary-foreground';
    const sizeCls =
      s === 'sm'
        ? 'h-4 min-w-4 px-1 text-[0.625rem]'
        : s === 'lg'
          ? 'h-6 min-w-6 px-1.5 text-sm'
          : 'h-5 min-w-5 px-1 text-xs';
    return cn('inline-flex items-center justify-center rounded-full font-medium tabular-nums', tone, sizeCls);
  });
}
