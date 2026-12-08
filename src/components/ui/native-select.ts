import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

/**
 * Native `<select>` with the styled wrapper + chevron. Compose with
 * `<ui-native-select-option>` / `<ui-native-select-optgroup>`.
 */
@Component({
  selector: 'ui-native-select',
  standalone: true,
  template: `
    <div [class]="wrapperClass()" data-slot="native-select-wrapper" [attr.data-size]="size()">
      <select
        data-slot="native-select"
        [attr.data-size]="size()"
        [class]="selectClass()"
        [attr.disabled]="disabled() ? '' : null"
      >
        <ng-content />
      </select>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        data-slot="native-select-icon"
        class="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  `,
  host: { class: 'contents' },
})
export class NativeSelectComponent {
  readonly size = input<'sm' | 'default'>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly wrapperClass = computed(() =>
    cn('group/native-select relative w-fit has-[select:disabled]:opacity-50', this.class()),
  );

  protected readonly selectClass = computed(() =>
    cn(
      'h-8 w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pr-8 pl-2.5 text-sm transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5',
    ),
  );
}

@Component({
  selector: 'option[uiNativeSelectOption], ui-native-select-option',
  standalone: true,
  template: `<ng-content />`,
  host: { 'data-slot': 'native-select-option', class: 'bg-[Canvas] text-[CanvasText]' },
})
export class NativeSelectOptionComponent {}

@Component({
  selector: 'optgroup[uiNativeSelectOptGroup], ui-native-select-optgroup',
  standalone: true,
  template: `<ng-content />`,
  host: { 'data-slot': 'native-select-optgroup', class: 'bg-[Canvas] text-[CanvasText]' },
})
export class NativeSelectOptGroupComponent {}

/** Direct `select` styling directive (kept for backward compatibility). */
import { Directive } from '@angular/core';
@Directive({
  selector: 'select[uiNativeSelect]',
  standalone: true,
  host: { 'data-slot': 'native-select', '[class]': 'computedClass()' },
})
export class NativeSelectDirective {
  readonly size = input<'default' | 'sm'>('default');
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pr-8 pl-2.5 text-sm transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50',
      this.size() === 'sm' ? 'h-7 text-xs' : 'h-8',
      this.class(),
    ),
  );
}
