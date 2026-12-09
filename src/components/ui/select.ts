import {
  Component,
  Directive,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { cn } from '@/lib/utils';

export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  template: `
    <button
      #triggerBtn
      type="button"
      role="combobox"
      data-slot="select-trigger"
      [attr.aria-expanded]="open()"
      [attr.data-size]="size()"
      [disabled]="isDisabled()"
      [class]="triggerClass()"
      (click)="toggle()"
    >
      <span class="truncate" [class.text-muted-foreground]="!selectedOption()">
        {{ selectedOption()?.label ?? placeholder() }}
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="size-4 shrink-0 text-muted-foreground transition-transform duration-150"
        [class.rotate-180]="open()"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <ng-template #selectTpl>
      <div
        role="listbox"
        data-slot="select-content"
        class="z-50 min-w-36 overflow-x-hidden overflow-y-auto max-h-60 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none animate-in fade-in-0 zoom-in-95"
        [style.width.px]="triggerWidth()"
      >
        @for (opt of options(); track opt.value) {
          <button
            type="button"
            role="option"
            [attr.aria-selected]="value() === opt.value"
            [disabled]="opt.disabled"
            (click)="selectOption(opt)"
            class="relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            <span class="truncate">{{ opt.label }}</span>
            @if (value() === opt.value) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="absolute right-2 size-4"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            }
          </button>
        }
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'select',
    class: 'block',
  },
})
export class SelectComponent<T = string> implements ControlValueAccessor, OnDestroy {
  @ViewChild('triggerBtn', { static: true }) triggerBtn!: ElementRef<HTMLElement>;
  @ViewChild('selectTpl', { static: true }) selectTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly options = input<SelectOption<T>[]>([]);
  readonly value = model<T | null>(null);
  readonly placeholder = input<string>('Select an option...');
  readonly size = input<'default' | 'sm'>('default');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly open = signal(false);
  protected readonly triggerWidth = signal(200);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly selectedOption = computed(() =>
    this.options().find((o) => o.value === this.value())
  );

  private onChange: (val: T | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly triggerClass = computed(() =>
    cn(
      'flex w-full items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 cursor-pointer',
      this.class()
    )
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.attachOverlay();
      } else {
        this.detachOverlay();
      }
    });
  }

  toggle(): void {
    if (this.isDisabled()) return;
    this.triggerWidth.set(this.triggerBtn.nativeElement.offsetWidth || 200);
    this.open.update((v) => !v);
  }

  selectOption(opt: SelectOption<T>): void {
    if (opt.disabled) return;
    this.value.set(opt.value);
    this.onChange(opt.value);
    this.onTouched();
    this.open.set(false);
  }

  private attachOverlay(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.triggerBtn)
        .withPositions([
          { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
          { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
        ]),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });

    this.overlayRef.backdropClick().subscribe(() => this.open.set(false));
    this.overlayRef.keydownEvents().subscribe((ev) => {
      if (ev.key === 'Escape') this.open.set(false);
    });

    this.overlayRef.attach(new TemplatePortal(this.selectTpl, this.vcr));
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  writeValue(val: T | null): void {
    this.value.set(val ?? null);
  }

  registerOnChange(fn: (val: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }

  ngOnDestroy(): void {
    this.detachOverlay();
  }
}

/* ==========================================================================
 * Composable family (shadcn composition), mirrors the source `select` parts.
 * Use alongside the simple `<ui-select [options]>` API above.
 *   <ui-select-primitive [(value)]>
 *     <button uiSelectTrigger>...<ui-select-value/></button>
 *     <ui-select-content> <button uiSelectItem value="x">…</button> …</ui-select-content>
 *   </ui-select-primitive>
 * ========================================================================== */

import {
  InjectionToken,
  forwardRef as forwardRefToken,
} from '@angular/core';

interface SelectPrimitiveContext {
  value: () => unknown;
  select: (val: unknown) => void;
}

export const SELECT_PRIMITIVE = new InjectionToken<SelectPrimitiveContext>('SELECT_PRIMITIVE');

@Component({
  selector: 'ui-select-primitive',
  standalone: true,
  template: `
    <div #root class="relative inline-block" data-slot="select">
      <ng-content select="[uiSelectTrigger]" />
      @if (open()) {
        <div
          role="listbox"
          data-slot="select-content"
          [class]="contentClass()"
          [style.min-width]="contentMinWidth()"
          class="absolute left-0 top-[calc(100%+4px)] z-50 max-h-60 overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95"
        >
          <div class="scroll-my-1 p-1"><ng-content /></div>
        </div>
      }
    </div>
  `,
  providers: [
    {
      provide: SELECT_PRIMITIVE,
      useFactory: (self: SelectPrimitiveComponent): SelectPrimitiveContext => ({
        value: () => self.value(),
        select: (v: unknown) => self.pick(v),
      }),
      deps: [forwardRefToken(() => SelectPrimitiveComponent)],
    },
  ],
  host: { class: 'contents' },
})
export class SelectPrimitiveComponent {
  readonly value = model<unknown>(null);
  readonly contentClass = input<string>('');
  protected readonly open = signal(false);

  protected pick(v: unknown): void {
    this.value.set(v);
    this.open.set(false);
  }

  toggleOpen(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }

  protected contentMinWidth(): string {
    return '8rem';
  }
}

@Directive({
  selector: '[uiSelectTrigger]',
  standalone: true,
  host: {
    'data-slot': 'select-trigger',
    role: 'combobox',
    '[attr.aria-expanded]': 'parent.open()',
    '(click)': 'parent.toggleOpen()',
  },
})
export class SelectTriggerDirective {
  protected readonly parent = inject(SelectPrimitiveComponent);
}

@Directive({
  selector: 'ui-select-value, [uiSelectValue]',
  standalone: true,
  host: { 'data-slot': 'select-value', class: 'flex flex-1 text-left' },
})
export class SelectValueDirective {}

@Directive({
  selector: '[uiSelectItem]',
  standalone: true,
  host: {
    role: 'option',
    'data-slot': 'select-item',
    '[class]': 'computedClass()',
    '[attr.aria-selected]': 'ctx.value() === value()',
    '(click)': 'choose()',
  },
})
export class SelectItemDirective {
  private readonly ctx = inject(SELECT_PRIMITIVE, { optional: true });
  readonly value = input<unknown>(null);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly computedClass = computed(() =>
    cn(
      "relative flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );

  protected choose(): void {
    if (this.disabled()) return;
    this.ctx?.select(this.value());
  }
}

@Directive({
  selector: '[uiSelectGroup]',
  standalone: true,
  host: { role: 'group', 'data-slot': 'select-group', class: 'block scroll-my-1 p-1' },
})
export class SelectGroupDirective {}

@Directive({
  selector: 'ui-select-label, [uiSelectLabel]',
  standalone: true,
  host: { 'data-slot': 'select-label', class: 'block px-1.5 py-1 text-xs text-muted-foreground' },
})
export class SelectLabelDirective {}

@Directive({
  selector: 'ui-select-separator, [uiSelectSeparator]',
  standalone: true,
  host: { role: 'separator', 'data-slot': 'select-separator', class: 'pointer-events-none -mx-1 my-1 block h-px bg-border' },
})
export class SelectSeparatorDirective {}
