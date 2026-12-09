import { Component, ElementRef, ViewChild, afterNextRender, computed, input, signal } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-scroll-shadow',
  standalone: true,
  template: `
    <div
      #scroller
      data-slot="scroll-shadow"
      [attr.data-orientation]="orientation()"
      [class]="computedClass()"
      [style.mask-image]="maskImage()"
      [style.-webkit-mask-image]="maskImage()"
      (scroll)="updateShadows()"
    >
      <ng-content />
    </div>
  `,
  host: {
    class: 'block',
  },
})
export class ScrollShadowComponent {
  @ViewChild('scroller') scroller?: ElementRef<HTMLElement>;

  readonly orientation = input<'vertical' | 'horizontal' | 'both'>('vertical');
  readonly size = input<number>(40);
  readonly visibility = input<'auto' | 'always' | 'never'>('auto');
  readonly class = input<string>('');

  private readonly hasStart = signal(false);
  private readonly hasEnd = signal(false);

  constructor() {
    afterNextRender(() => this.updateShadows());
  }

  protected readonly computedClass = computed(() =>
    cn('overflow-auto [scrollbar-width:thin]', this.class())
  );

  protected readonly maskImage = computed(() => {
    if (this.visibility() === 'never') return 'none';
    const sz = this.size();
    const showStart = this.visibility() === 'always' || this.hasStart();
    const showEnd = this.visibility() === 'always' || this.hasEnd();
    if (!showStart && !showEnd) return 'none';
    const dir = this.orientation() === 'horizontal' ? 'to right' : 'to bottom';
    const startStop = showStart ? `transparent, black ${sz}px` : 'black 0px';
    const endStop = showEnd ? `black calc(100% - ${sz}px), transparent` : 'black 100%';
    return `linear-gradient(${dir}, ${startStop}, ${endStop})`;
  });

  updateShadows(): void {
    const el = this.scroller?.nativeElement;
    if (!el) return;
    if (this.orientation() === 'horizontal') {
      this.hasStart.set(el.scrollLeft > 1);
      this.hasEnd.set(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    } else {
      this.hasStart.set(el.scrollTop > 1);
      this.hasEnd.set(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
    }
  }
}
