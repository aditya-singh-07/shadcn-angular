import { Directive, Component, computed, input } from '@angular/core';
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
  },
);

export type AttachmentVariants = VariantProps<typeof attachmentVariants>;

export type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';

@Component({
  selector: 'ui-attachment',
  standalone: true,
  template: `<div
    data-slot="attachment"
    [attr.data-state]="state()"
    [attr.data-size]="size()"
    [attr.data-orientation]="orientation()"
    [class]="computedClass()"
  ><ng-content /></div>`,
  host: { class: 'contents' },
})
export class AttachmentComponent {
  readonly state = input<AttachmentState>('done');
  readonly size = input<AttachmentVariants['size']>('default');
  readonly orientation = input<AttachmentVariants['orientation']>('horizontal');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(attachmentVariants({ size: this.size(), orientation: this.orientation() }), this.class()),
  );
}

export const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        icon: '',
        image:
          'opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover',
      },
    },
    defaultVariants: { variant: 'icon' },
  },
);

export type AttachmentMediaVariants = VariantProps<typeof attachmentMediaVariants>;

@Component({
  selector: 'ui-attachment-media',
  standalone: true,
  template: `<div
    data-slot="attachment-media"
    [attr.data-variant]="variant()"
    [class]="computedClass()"
  ><ng-content /></div>`,
  host: { class: 'contents' },
})
export class AttachmentMediaComponent {
  readonly variant = input<AttachmentMediaVariants['variant']>('icon');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(attachmentMediaVariants({ variant: this.variant() }), this.class()),
  );
}

@Component({
  selector: 'ui-attachment-content',
  standalone: true,
  template: `<div data-slot="attachment-content" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class AttachmentContentComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1', this.class()),
  );
}

@Component({
  selector: 'ui-attachment-title',
  standalone: true,
  template: `<span data-slot="attachment-title" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class AttachmentTitleComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-attachment-description',
  standalone: true,
  template: `<span data-slot="attachment-description" [class]="computedClass()"><ng-content /></span>`,
  host: { class: 'contents' },
})
export class AttachmentDescriptionComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'mt-0.5 block min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive/80 max-w-full',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-attachment-actions',
  standalone: true,
  template: `<div data-slot="attachment-actions" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class AttachmentActionsComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-attachment-group',
  standalone: true,
  template: `<div data-slot="attachment-group" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class AttachmentGroupComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start',
      this.class(),
    ),
  );
}

@Directive({
  selector: '[uiAttachmentTrigger]',
  standalone: true,
  host: {
    'data-slot': 'attachment-trigger',
    type: 'button',
  },
})
export class AttachmentTriggerDirective {}
