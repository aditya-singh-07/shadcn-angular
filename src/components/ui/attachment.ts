import { Component, Directive, computed, input, output } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const attachmentVariants = cva(
  'group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground transition-colors focus-within:ring-1 focus-within:ring-ring/50 has-[>a,>button]:hover:bg-muted/50 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed',
  {
    variants: {
      size: {
        default:
          'gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2',
        sm: 'gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5',
        xs: 'gap-1.5 rounded-lg text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1',
      },
      orientation: {
        horizontal: 'min-w-40 items-center',
        vertical: 'w-24 flex-col has-data-[slot=attachment-content]:w-30',
      },
    },
    defaultVariants: {
      size: 'default',
      orientation: 'horizontal',
    },
  }
);

export type AttachmentVariants = VariantProps<typeof attachmentVariants>;

@Component({
  selector: 'ui-attachment',
  standalone: true,
  template: `
    <div
      data-slot="attachment"
      [attr.data-state]="state()"
      [attr.data-size]="attachmentSize()"
      [attr.data-orientation]="orientation()"
      [class]="computedClass()"
    >
      @if (name()) {
        <div
          data-slot="attachment-media"
          class="relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
        </div>
        <div data-slot="attachment-content" class="max-w-full min-w-0 flex-1 leading-tight">
          <div data-slot="attachment-title" class="truncate font-medium">{{ name() }}</div>
          @if (size()) {
            <div data-slot="attachment-description" class="truncate text-xs text-muted-foreground">{{ size() }}</div>
          }
        </div>
        @if (removable()) {
          <button
            type="button"
            (click)="remove.emit()"
            aria-label="Remove attachment"
            class="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        }
      } @else {
        <ng-content />
      }
    </div>
  `,
  host: { class: 'contents' },
})
export class AttachmentComponent {
  readonly name = input<string>('');
  readonly size = input<string>('');
  readonly removable = input<boolean>(true);
  readonly state = input<'idle' | 'uploading' | 'processing' | 'error' | 'done'>('done');
  readonly attachmentSize = input<AttachmentVariants['size']>('default');
  readonly orientation = input<AttachmentVariants['orientation']>('horizontal');
  readonly class = input<string>('');
  readonly remove = output<void>();

  protected readonly computedClass = computed(() =>
    cn(
      attachmentVariants({ size: this.attachmentSize(), orientation: this.orientation() }),
      this.class()
    )
  );
}

@Component({
  selector: 'ui-attachment-media',
  standalone: true,
  template: `
    <div data-slot="attachment-media" [attr.data-variant]="variant()" [class]="computedClass()">
      <ng-content>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
      </ng-content>
    </div>
  `,
  host: { class: 'contents' },
})
export class AttachmentMediaComponent {
  readonly variant = input<'icon' | 'image'>('icon');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.variant() === 'image' && '*:[img]:aspect-square *:[img]:w-full *:[img]:object-cover',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-attachment-content, [uiAttachmentContent]',
  standalone: true,
  host: {
    'data-slot': 'attachment-content',
    '[class]': 'computedClass()',
  },
})
export class AttachmentContentDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1', this.class())
  );
}

@Directive({
  selector: 'ui-attachment-title, [uiAttachmentTitle]',
  standalone: true,
  host: {
    'data-slot': 'attachment-title',
    '[class]': 'computedClass()',
  },
})
export class AttachmentTitleDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('truncate font-medium', this.class()));
}

@Directive({
  selector: 'ui-attachment-description, [uiAttachmentDescription]',
  standalone: true,
  host: {
    'data-slot': 'attachment-description',
    '[class]': 'computedClass()',
  },
})
export class AttachmentDescriptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('truncate text-xs text-muted-foreground', this.class())
  );
}
