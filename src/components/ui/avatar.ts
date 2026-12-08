import {
  Component,
  Directive,
  computed,
  input,
  signal,
} from '@angular/core';
import { cn } from '@/lib/utils';

@Directive({
  selector: 'ui-avatar, [uiAvatar]',
  standalone: true,
  host: {
    'data-slot': 'avatar',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class AvatarDirective {
  readonly size = input<'default' | 'sm' | 'lg'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten',
      this.class()
    )
  );
}

@Directive({
  selector: 'img[uiAvatarImage]',
  standalone: true,
  host: {
    'data-slot': 'avatar-image',
    '[class]': 'computedClass()',
    '(error)': 'hasError.set(true)',
    '(load)': 'hasError.set(false)',
    '[style.display]': 'hasError() ? "none" : null',
  },
})
export class AvatarImageDirective {
  readonly class = input<string>('');
  protected readonly hasError = signal(false);

  protected readonly computedClass = computed(() =>
    cn('relative z-10 aspect-square size-full rounded-full object-cover', this.class())
  );
}

@Directive({
  selector: 'ui-avatar-fallback, [uiAvatarFallback]',
  standalone: true,
  host: {
    'data-slot': 'avatar-fallback',
    '[class]': 'computedClass()',
  },
})
export class AvatarFallbackDirective {
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'absolute inset-0 flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-avatar-badge, [uiAvatarBadge]',
  standalone: true,
  host: {
    'data-slot': 'avatar-badge',
    '[class]': 'computedClass()',
  },
})
export class AvatarBadgeDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none',
      'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
      'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2',
      'group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2',
      this.class()
    )
  );
}

@Directive({
  selector: 'ui-avatar-group, [uiAvatarGroup]',
  standalone: true,
  host: {
    'data-slot': 'avatar-group',
    '[class]': 'computedClass()',
  },
})
export class AvatarGroupDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background',
      this.class()
    )
  );
}

@Component({
  selector: 'ui-avatar-group-count',
  standalone: true,
  template: `<ng-content />`,
  host: {
    'data-slot': 'avatar-group-count',
    '[class]': 'computedClass()',
  },
})
export class AvatarGroupCountComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
      this.class()
    )
  );
}
