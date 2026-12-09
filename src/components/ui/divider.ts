import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

@Component({
  selector: 'ui-divider',
  standalone: true,
  template: `
    @if (label()) {
      <div
        data-slot="divider"
        [attr.data-orientation]="orientation()"
        [attr.data-align]="align()"
        [class]="computedClass()"
      >
        @if (align() !== 'start') {
          <span aria-hidden="true" [class]="lineClass()"></span>
        }
        <div
          data-slot="divider-content"
          class="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground"
        >
          <ng-content>{{ label() }}</ng-content>
        </div>
        @if (align() !== 'end') {
          <span aria-hidden="true" [class]="lineClass()"></span>
        }
      </div>
    } @else {
      <div
        role="separator"
        data-slot="divider"
        [attr.aria-orientation]="orientation()"
        [attr.data-orientation]="orientation()"
        [class]="wrapperClass()"
      >
        <span aria-hidden="true" [class]="lineClass()"></span>
      </div>
    }
  `,
  host: {
    class: 'block',
  },
})
export class DividerComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly variant = input<'solid' | 'dashed' | 'dotted'>('solid');
  readonly align = input<'start' | 'center' | 'end'>('center');
  readonly label = input<string>('');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'flex items-center',
      this.orientation() === 'vertical' ? 'flex-col gap-2 self-stretch' : 'w-full gap-3',
      this.class()
    )
  );

  protected readonly wrapperClass = computed(() =>
    cn(this.orientation() === 'vertical' ? 'flex self-stretch' : 'flex w-full', this.class())
  );

  protected readonly lineClass = computed(() => {
    const isVert = this.orientation() === 'vertical';
    const v = this.variant();
    return cn(
      'border-border flex-1',
      isVert ? 'min-h-4 w-0 border-s' : 'h-0 min-w-4 border-t',
      v === 'dashed' ? 'border-dashed' : v === 'dotted' ? (isVert ? 'border-dotted border-s-2' : 'border-dotted border-t-2') : 'border-solid'
    );
  });
}
