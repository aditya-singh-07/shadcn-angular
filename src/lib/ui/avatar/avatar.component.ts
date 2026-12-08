import { Component, computed, input, signal } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"avatar"',
    '[attr.data-size]': 'size()',
    '[class]': 'computedClass()',
  },
})
export class UiAvatar {
  readonly size = input<'default' | 'sm' | 'lg'>('default');
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      'group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-avatar-image, img[uiAvatarImage]',
  standalone: true,
  template: `
    @if (!hasError() && src()) {
      <img
        [src]="src()"
        [alt]="alt()"
        (error)="hasError.set(true)"
        (load)="hasError.set(false)"
        class="aspect-square size-full rounded-full object-cover"
      />
    }
  `,
  host: {
    '[attr.data-slot]': '"avatar-image"',
    '[class]': 'computedClass()',
  },
})
export class UiAvatarImage {
  readonly src = input<string>('');
  readonly alt = input<string>('');
  readonly class = input<string>('');
  protected readonly hasError = signal(false);

  protected readonly computedClass = computed(() =>
    cn(
      'aspect-square size-full rounded-full object-cover',
      this.hasError() || !this.src() ? 'hidden' : 'block',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-avatar-fallback',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"avatar-fallback"',
    '[class]': 'computedClass()',
  },
})
export class UiAvatarFallback {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-avatar-badge',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"avatar-badge"',
    '[class]': 'computedClass()',
  },
})
export class UiAvatarBadge {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none',
      'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
      'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2',
      'group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2',
      this.class(),
    ),
  );
}

@Component({
  selector: 'ui-avatar-group',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"avatar-group"',
    '[class]': 'computedClass()',
  },
})
export class UiAvatarGroup {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background',
      this.class(),
    ),
  );
}
