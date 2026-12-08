import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '@/lib/utils';

function hsvToHex(h: number, s: number, v: number): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    const val = v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
    return Math.round(val * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(5)}${f(3)}${f(1)}`;
}

function hexToHsv(hex: string): { h: number; s: number; v: number } | null {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

@Component({
  selector: 'ui-color-picker',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ColorPickerComponent),
      multi: true,
    },
  ],
  template: `
    <div data-slot="color-picker" [class]="computedClass()">
      <!-- 2D Saturation / Value Area -->
      <div
        data-slot="color-picker-area"
        (pointerdown)="startAreaDrag($event)"
        class="relative h-36 w-full cursor-crosshair overflow-hidden rounded-lg border border-border select-none touch-none"
        [style.background-color]="'hsl(' + hue() + ', 100%, 50%)'"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-white to-transparent"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div
          class="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm ring-1 ring-black/30"
          [style.left.%]="sat() * 100"
          [style.top.%]="(1 - val()) * 100"
        ></div>
      </div>

      <!-- Hue Slider -->
      <div class="relative flex h-4 w-full items-center">
        <div
          class="h-2.5 w-full rounded-full border border-border/50"
          style="background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)"
        ></div>
        <div
          class="pointer-events-none absolute size-3.5 -translate-x-1/2 rounded-full border-2 border-white shadow-sm ring-1 ring-black/30"
          [style.left.%]="(hue() / 360) * 100"
          [style.background-color]="'hsl(' + hue() + ', 100%, 50%)'"
        ></div>
        <input
          type="range"
          min="0"
          max="360"
          [value]="hue()"
          [disabled]="isDisabled()"
          (input)="onHueChange($any($event.target).value)"
          aria-label="Hue"
          class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>

      <!-- Swatch + Hex Input + Eyedropper -->
      <div class="flex items-center gap-2">
        <span
          data-slot="color-picker-swatch"
          class="size-7 shrink-0 rounded-md border border-border shadow-xs"
          [style.background-color]="value()"
        ></span>
        <input
          type="text"
          [value]="value()"
          [disabled]="isDisabled()"
          (input)="onHexInput($any($event.target).value)"
          aria-label="Hex color"
          class="h-7 w-full rounded-md border border-input bg-transparent px-2 font-mono text-xs uppercase outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
        />
        <button
          type="button"
          [disabled]="isDisabled()"
          (click)="pickFromScreen()"
          aria-label="Pick from screen"
          class="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-input bg-background text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-50 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/></svg>
        </button>
      </div>
    </div>
  `,
  host: {
    class: 'inline-block',
  },
})
export class ColorPickerComponent implements ControlValueAccessor {
  readonly value = model<string>('#6366f1');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly hue = signal(239);
  protected readonly sat = signal(0.59);
  protected readonly val = signal(0.95);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn('flex w-60 flex-col gap-3 rounded-xl border bg-popover p-3 text-popover-foreground shadow-sm', this.class())
  );

  startAreaDrag(event: PointerEvent): void {
    if (this.isDisabled()) return;
    const area = event.currentTarget as HTMLElement;
    const updateFromPointer = (ev: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
      const v = Math.min(1, Math.max(0, 1 - (ev.clientY - rect.top) / rect.height));
      this.sat.set(s);
      this.val.set(v);
      this.commitHsv();
    };
    updateFromPointer(event);
    const onMove = (ev: PointerEvent) => updateFromPointer(ev);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  onHueChange(raw: string): void {
    if (this.isDisabled()) return;
    this.hue.set(Number(raw));
    this.commitHsv();
  }

  onHexInput(raw: string): void {
    if (this.isDisabled()) return;
    this.value.set(raw);
    const parsed = hexToHsv(raw);
    if (parsed) {
      this.hue.set(parsed.h);
      this.sat.set(parsed.s);
      this.val.set(parsed.v);
      this.onChange(raw);
      this.onTouched();
    }
  }

  async pickFromScreen(): Promise<void> {
    if (this.isDisabled()) return;
    const w = window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } };
    if (!w.EyeDropper) return;
    try {
      const res = await new w.EyeDropper().open();
      if (res?.sRGBHex) this.onHexInput(res.sRGBHex);
    } catch {
      // user cancelled eyedropper
    }
  }

  private commitHsv(): void {
    const hex = hsvToHex(this.hue(), this.sat(), this.val());
    this.value.set(hex);
    this.onChange(hex);
    this.onTouched();
  }

  writeValue(val: string): void {
    const hex = val ?? '#6366f1';
    this.value.set(hex);
    const parsed = hexToHsv(hex);
    if (parsed) {
      this.hue.set(parsed.h);
      this.sat.set(parsed.s);
      this.val.set(parsed.v);
    }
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
}
