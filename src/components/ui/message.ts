import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

/** Legacy single-component message (kept for showcase). Prefer the parts below. */
@Component({
  selector: 'ui-message',
  standalone: true,
  template: `
    <div data-slot="message" [attr.data-from]="from()" [class]="computedClass()">
      <div
        class="max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed"
        [class.bg-primary]="from() === 'user'"
        [class.text-primary-foreground]="from() === 'user'"
        [class.ml-auto]="from() === 'user'"
        [class.bg-muted]="from() === 'assistant'"
        [class.text-foreground]="from() === 'assistant'"
      >
        <ng-content />
      </div>
    </div>
  `,
  host: { class: 'block w-full' },
})
export class MessageComponent {
  readonly from = input<'user' | 'assistant'>('assistant');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex w-full flex-col gap-1', this.class()));
}

/** Composable parts (mirror source `message`). */
@Component({
  selector: 'ui-message-group',
  standalone: true,
  template: `<div data-slot="message-group" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageGroupComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex min-w-0 flex-col gap-2', this.class()));
}

@Component({
  selector: 'ui-message-row',
  standalone: true,
  template: `<div data-slot="message" [attr.data-align]="align()" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageRowComponent {
  readonly align = input<'start' | 'end'>('start');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse', this.class()),
  );
}

@Component({
  selector: 'ui-message-avatar',
  standalone: true,
  template: `<div data-slot="message-avatar" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageAvatarComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted', this.class()),
  );
}

@Component({
  selector: 'ui-message-content',
  standalone: true,
  template: `<div data-slot="message-content" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageContentComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex w-full min-w-0 flex-col gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end', this.class()),
  );
}

@Component({
  selector: 'ui-message-header',
  standalone: true,
  template: `<div data-slot="message-header" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageHeaderComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'ui-message-footer',
  standalone: true,
  template: `<div data-slot="message-footer" [class]="computedClass()"><ng-content /></div>`,
  host: { class: 'contents' },
})
export class MessageFooterComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-data-[align=end]/message:justify-end', this.class()),
  );
}
