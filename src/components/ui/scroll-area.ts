import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

/** Scrollable viewport with a thin, styled scrollbar (native scrolling). */
@Component({
  selector: 'ui-scroll-area',
  standalone: true,
  template: `
    <div data-slot="scroll-area" [class]="computedClass()">
      <div
        data-slot="scroll-area-viewport"
        class="size-full overflow-auto rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar]:h-2.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent"
        [class]="viewportClass()"
      >
        <ng-content />
      </div>
    </div>
  `,
  host: { class: 'block' },
})
export class ScrollAreaComponent {
  readonly class = input<string>('');
  readonly viewportClass = input<string>('');

  protected readonly computedClass = computed(() => cn('relative overflow-hidden', this.class()));
}

@Component({
  selector: 'ui-scroll-bar',
  standalone: true,
  template: `<div data-slot="scroll-area-scrollbar" [attr.data-orientation]="orientation()" [class]="computedClass()"><div data-slot="scroll-area-thumb" class="relative flex-1 rounded-full bg-border"></div></div>`,
  host: { class: 'contents' },
})
export class ScrollBarComponent {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex touch-none p-px transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5',
      this.class(),
    ),
  );
}
