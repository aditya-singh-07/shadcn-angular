import { Component, computed, input, output } from '@angular/core';
import { InputDirective, LabelDirective, PopoverComponent } from '@/components/ui';
import { cssColorToHex } from '@/lib/css-color';
import { formatTokenLabel, type ThemeTokenKey } from '@/lib/theme';

/** Single token row: label, swatch popover with native color input, and raw value input. */
@Component({
  selector: 'app-theme-color-token-field',
  standalone: true,
  imports: [InputDirective, LabelDirective, PopoverComponent],
  template: `
    <div class="grid gap-1.5">
      <label uiLabel class="text-xs">{{ label() }}</label>
      <div class="flex items-center gap-2">
        <ui-popover contentClass="w-56 p-3" triggerClass="block">
          <button
            uiPopoverTrigger
            type="button"
            [attr.aria-label]="'Pick ' + label()"
            class="border-border hover:ring-ring/40 size-8 shrink-0 rounded-md border transition-shadow hover:ring-2"
            [style.background]="value()"
          ></button>
          <p class="text-muted-foreground mb-2 text-xs font-medium">Color picker</p>
          <input
            type="color"
            [value]="hex()"
            (input)="valueChange.emit($any($event.target).value)"
            class="border-border h-10 w-full cursor-pointer rounded-md border bg-transparent"
          />
        </ui-popover>
        <input
          uiInput
          [value]="value()"
          (input)="valueChange.emit($any($event.target).value)"
          class="h-8 font-mono text-xs"
        />
      </div>
    </div>
  `,
  host: { class: 'block' },
})
export class ThemeColorTokenFieldComponent {
  readonly tokenKey = input.required<ThemeTokenKey>();
  readonly value = input.required<string>();
  readonly valueChange = output<string>();

  protected readonly label = computed(() => formatTokenLabel(this.tokenKey()));
  protected readonly hex = computed(() => cssColorToHex(this.value()));
}
