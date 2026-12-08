import { Component, computed, inject, signal } from '@angular/core';
import {
  ButtonDirective,
  CollapsibleContentDirective,
  CollapsibleDirective,
  CollapsibleTriggerDirective,
  LabelDirective,
  PopoverComponent,
  SeparatorDirective,
  SliderComponent,
  ToastService,
} from '@/components/ui';
import { fontPresets } from '@/lib/font-presets';
import { ThemeService } from '@/lib/theme.service';
import {
  THEME_COLOR_CUSTOM_KEYS,
  getActiveThemeAccentName,
  themeAccentColors,
  type ThemeAccentColor,
} from '@/lib/theme-accent-colors';
import { themePresets, type ThemePreset } from '@/lib/theme-presets';
import { TOKEN_GROUPS, type AppearanceMode } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { ThemeColorTokenFieldComponent } from './theme-color-token-field.component';

const APPEARANCE_OPTIONS: AppearanceMode[] = ['light', 'dark'];

@Component({
  selector: 'app-theme-panel',
  standalone: true,
  imports: [
    ButtonDirective,
    CollapsibleContentDirective,
    CollapsibleDirective,
    CollapsibleTriggerDirective,
    LabelDirective,
    PopoverComponent,
    SeparatorDirective,
    SliderComponent,
    ThemeColorTokenFieldComponent,
  ],
  template: `
    <div class="border-border bg-card flex min-h-0 w-full flex-1 flex-col overflow-hidden">
      <div class="border-border space-y-1 border-b p-4">
        <h2 class="text-sm font-semibold">Theme</h2>
        <p class="text-muted-foreground text-xs">
          Customize tokens like the Shadcn UI Kit generator.
        </p>
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div class="space-y-6 p-4">
          <!-- Appearance -->
          <div class="space-y-2">
            <label uiLabel>Appearance</label>
            <div class="bg-muted flex rounded-lg p-1">
              @for (mode of appearanceOptions; track mode) {
                <button
                  type="button"
                  (click)="theme.setAppearance(mode)"
                  [class]="appearanceButtonClass(mode)"
                >
                  {{ mode }}
                </button>
              }
            </div>
          </div>

          <!-- Theme color -->
          <div class="space-y-2">
            <label uiLabel>Theme color</label>
            <ui-popover contentClass="w-[min(20rem,calc(100vw-2rem))]" triggerClass="block w-full">
              <button
                uiPopoverTrigger
                type="button"
                class="border-border hover:bg-muted/60 flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors"
              >
                <span
                  class="border-border size-6 shrink-0 rounded-full border"
                  [style.background]="activeTokens().primary"
                  aria-hidden="true"
                ></span>
                <span class="flex-1 font-medium">{{ themeColorLabel() }}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-muted-foreground size-4 shrink-0"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div class="mt-1 flex flex-col gap-0.5 text-sm">
                <span class="font-medium">Customize theme</span>
                <span class="text-muted-foreground">
                  Pick an accent color or fine-tune brand tokens.
                </span>
              </div>

              <div class="mt-2 grid grid-cols-6 gap-2">
                @for (accent of accentColors; track accent.id) {
                  <button
                    type="button"
                    [title]="accent.name"
                    [attr.aria-label]="accent.name"
                    (click)="theme.applyAccent(accent)"
                    [class]="accentSwatchClass(accent)"
                    [style.background]="accentSwatch(accent)"
                  ></button>
                }
              </div>

              <ui-separator class="my-3" />

              <div class="max-h-64 space-y-3 overflow-y-auto overscroll-contain pr-1">
                @for (key of colorCustomKeys; track key) {
                  <app-theme-color-token-field
                    [tokenKey]="key"
                    [value]="activeTokens()[key]"
                    (valueChange)="theme.updateToken(key, $event)"
                  />
                }
              </div>
            </ui-popover>
          </div>

          <!-- Presets -->
          <div class="space-y-2">
            <label uiLabel>Presets</label>
            <div class="grid grid-cols-2 gap-2">
              @for (preset of presets; track preset.id) {
                <button
                  type="button"
                  (click)="theme.setPreset(preset.state)"
                  class="border-border hover:bg-muted/60 rounded-lg border px-3 py-2 text-left text-sm transition-colors"
                >
                  <span class="font-medium">{{ preset.name }}</span>
                  <span class="text-muted-foreground mt-0.5 block text-xs leading-snug">
                    {{ preset.description }}
                  </span>
                </button>
              }
            </div>
          </div>

          <!-- Radius -->
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <label uiLabel>Radius</label>
              <span class="text-muted-foreground text-xs tabular-nums">
                {{ theme.state().radius }}
              </span>
            </div>
            <ui-slider
              [value]="radiusSlider()"
              [min]="0"
              [max]="150"
              [step]="1"
              ariaLabel="Corner radius"
              (valueChange)="theme.setRadius($event)"
            />
          </div>

          <!-- Font -->
          <div class="space-y-2">
            <label uiLabel>Font</label>
            <div class="grid grid-cols-2 gap-2">
              @for (preset of fonts; track preset.id) {
                <button
                  type="button"
                  (click)="theme.setFontPreset(preset.id)"
                  [class]="fontButtonClass(preset.id)"
                >
                  <span class="block font-medium" [style.font-family]="preset.stacks.sans">
                    {{ preset.name }}
                  </span>
                  <span class="text-muted-foreground mt-0.5 block text-xs leading-snug">
                    {{ preset.description }}
                  </span>
                </button>
              }
            </div>
          </div>

          <!-- Letter spacing -->
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <label uiLabel>Letter spacing</label>
              <span class="text-muted-foreground text-xs tabular-nums">
                {{ theme.state().typography.letterSpacing }}
              </span>
            </div>
            <ui-slider
              [value]="letterSpacingSlider()"
              [min]="-50"
              [max]="100"
              [step]="1"
              ariaLabel="Letter spacing"
              (valueChange)="theme.setLetterSpacing($event)"
            />
          </div>

          <ui-separator />

          @for (group of tokenGroups; track group.label) {
            <div
              uiCollapsible
              [open]="groupOpen()[group.label]"
              (openChange)="setGroupOpen(group.label, $event)"
            >
              <button
                type="button"
                uiCollapsibleTrigger
                class="hover:text-foreground text-muted-foreground flex w-full items-center justify-between py-1 text-sm font-medium"
              >
                {{ group.label }}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-4"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div uiCollapsibleContent class="space-y-3 pt-2">
                @for (key of group.keys; track key) {
                  <app-theme-color-token-field
                    [tokenKey]="key"
                    [value]="activeTokens()[key]"
                    (valueChange)="theme.updateToken(key, $event)"
                  />
                }
              </div>
            </div>
          }
        </div>
      </div>

      <div class="border-border bg-card flex shrink-0 gap-2 border-t p-4">
        <button uiButton variant="outline" class="flex-1" (click)="theme.reset()">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Reset
        </button>
        <button uiButton class="flex-1" (click)="copyCss()">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
          Copy CSS
        </button>
      </div>
    </div>
  `,
  host: { class: 'contents' },
})
export class ThemePanelComponent {
  protected readonly theme = inject(ThemeService);
  private readonly toast = inject(ToastService);

  protected readonly appearanceOptions = APPEARANCE_OPTIONS;
  protected readonly accentColors = themeAccentColors;
  protected readonly colorCustomKeys = THEME_COLOR_CUSTOM_KEYS;
  protected readonly presets: ThemePreset[] = themePresets;
  protected readonly fonts = fontPresets;
  protected readonly tokenGroups = TOKEN_GROUPS;
  /** Open state per token group; only the primary group starts expanded. */
  protected readonly groupOpen = signal<Record<string, boolean>>(
    Object.fromEntries(TOKEN_GROUPS.map((group) => [group.label, group.label === 'Primary'])),
  );

  protected readonly activeTokens = this.theme.tokens;
  protected readonly themeColorLabel = computed(() => getActiveThemeAccentName(this.theme.state()));

  protected readonly radiusSlider = computed(() => parseFloat(this.theme.state().radius) * 100 || 0);
  protected readonly letterSpacingSlider = computed(
    () => Math.round(parseFloat(this.theme.state().typography.letterSpacing) * 1000) || 0,
  );

  protected setGroupOpen(label: string, open: boolean): void {
    this.groupOpen.update((state) => ({ ...state, [label]: open }));
  }

  protected accentSwatch(accent: ThemeAccentColor): string {
    return this.theme.state().appearance === 'dark' ? accent.dark.primary : accent.light.primary;
  }

  protected appearanceButtonClass(mode: AppearanceMode): string {
    return cn(
      'flex-1 rounded-md px-3 py-1.5 text-sm capitalize transition-colors',
      this.theme.state().appearance === mode
        ? 'bg-background shadow-sm'
        : 'text-muted-foreground hover:text-foreground',
    );
  }

  protected accentSwatchClass(accent: ThemeAccentColor): string {
    return cn(
      'border-border size-8 rounded-full border transition-transform hover:scale-105',
      this.theme.state().light.primary === accent.light.primary &&
        'ring-primary ring-2 ring-offset-2 ring-offset-popover',
    );
  }

  protected fontButtonClass(id: string): string {
    return cn(
      'border-border rounded-lg border px-3 py-2 text-left text-sm transition-colors',
      this.theme.state().typography.fontPresetId === id
        ? 'border-primary bg-primary/5 ring-primary/30 ring-1'
        : 'hover:bg-muted/60',
    );
  }

  protected async copyCss(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.theme.css());
      this.toast.show('Theme CSS copied', {
        description: 'CSS variables for the current theme are on your clipboard.',
        variant: 'success',
      });
    } catch {
      this.toast.show('Could not copy CSS', {
        description: 'Clipboard access is unavailable in this browser.',
        variant: 'error',
      });
    }
  }
}
