import {
  Component,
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

@Component({
  selector: 'ui-autocomplete',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AutocompleteComponent),
      multi: true,
    },
  ],
  template: `
    <div #inputWrap class="relative w-full">
      <input
        type="text"
        role="combobox"
        [attr.aria-expanded]="open()"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="isDisabled()"
        (focus)="onFocus()"
        (input)="onInput($event)"
        [class]="inputClass()"
      />
      @if (showClear() && value() && !isDisabled()) {
        <button
          type="button"
          (click)="clearValue()"
          aria-label="Clear"
          class="absolute top-1/2 right-2 -translate-y-1/2 inline-flex size-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      } @else if (showTrigger()) {
        <button
          type="button"
          (click)="onFocus()"
          aria-label="Toggle suggestions"
          class="absolute top-1/2 right-2 -translate-y-1/2 inline-flex size-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
        </button>
      }
    </div>

    <ng-template #listTpl>
      <div
        role="listbox"
        data-slot="autocomplete-content"
        class="z-50 max-h-96 overflow-y-auto rounded-lg bg-popover py-0.5 px-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100"
        [style.width.px]="triggerWidth()"
      >
        @for (item of filtered(); track item) {
          <button
            type="button"
            role="option"
            (click)="pick(item)"
            class="flex w-full cursor-default items-center rounded-md px-1.5 py-1 text-left text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          >
            {{ item }}
          </button>
        } @empty {
          <div class="py-2 text-center text-sm text-muted-foreground">No matches</div>
        }
      </div>
    </ng-template>
  `,
  host: {
    'data-slot': 'autocomplete',
    class: 'block w-full',
  },
})
export class AutocompleteComponent implements ControlValueAccessor, OnDestroy {
  @ViewChild('inputWrap', { static: true }) inputWrap!: ElementRef<HTMLElement>;
  @ViewChild('listTpl', { static: true }) listTpl!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef: OverlayRef | null = null;

  readonly suggestions = input<string[]>([]);
  readonly value = model<string>('');
  readonly placeholder = input<string>('Type to search...');
  readonly disabled = input<boolean>(false);
  readonly size = input<'sm' | 'default' | 'lg'>('default');
  readonly showClear = input<boolean>(false);
  readonly showTrigger = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly open = signal(false);
  protected readonly triggerWidth = signal(220);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly filtered = computed(() => {
    const q = this.value().toLowerCase().trim();
    if (!q) return this.suggestions();
    return this.suggestions().filter((s) => s.toLowerCase().includes(q));
  });

  protected readonly inputClass = computed(() => {
    const sizeCls = this.size() === 'sm' ? 'h-7' : this.size() === 'lg' ? 'h-9' : 'h-8';
    return cn(
      'w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
      sizeCls,
      this.class()
    );
  });

  constructor() {
    effect(() => {
      if (this.open()) this.attach();
      else this.detach();
    });
  }

  onFocus(): void {
    if (this.isDisabled()) return;
    this.triggerWidth.set(this.inputWrap.nativeElement.offsetWidth || 220);
    this.open.set(true);
  }

  onInput(ev: Event): void {
    const val = (ev.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
    if (!this.open()) this.onFocus();
  }

  pick(item: string): void {
    this.value.set(item);
    this.onChange(item);
    this.onTouched();
    this.open.set(false);
  }

  clearValue(): void {
    this.value.set('');
    this.onChange('');
    this.onTouched();
  }

  private attach(): void {
    if (this.overlayRef) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.inputWrap)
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
    this.overlayRef.attach(new TemplatePortal(this.listTpl, this.vcr));
  }

  private detach(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  writeValue(val: string): void {
    this.value.set(val ?? '');
  }
  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
  ngOnDestroy(): void {
    this.detach();
  }
}
