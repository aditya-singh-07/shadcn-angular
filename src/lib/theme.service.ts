import { Injectable, computed, effect, signal } from '@angular/core';
import { getFontPreset } from '@/lib/font-presets';
import { loadGoogleFont } from '@/lib/google-font-loader';
import { applyThemeAccentColor, type ThemeAccentColor } from '@/lib/theme-accent-colors';
import {
  applyThemeToElement,
  createDefaultThemeState,
  exportThemeCss,
  type AppearanceMode,
  type ThemeState,
  type ThemeTokenKey,
} from '@/lib/theme';

const STORAGE_KEY = 'shadcn-angular:theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly state = signal<ThemeState>(createDefaultThemeState());

  readonly appearance = computed(() => this.state().appearance);
  readonly isDark = computed(() => this.state().appearance === 'dark');
  readonly tokens = computed(() => {
    const state = this.state();
    return state.appearance === 'dark' ? state.dark : state.light;
  });

  constructor() {
    if (typeof window !== 'undefined') {
      this.restore();
    }

    effect(() => {
      const state = this.state();
      if (typeof document !== 'undefined') {
        applyThemeToElement(document.documentElement, state);
      }
      loadGoogleFont(getFontPreset(state.typography.fontPresetId).googleUrl);
      this.persist(state);
    });
  }

  setAppearance(appearance: AppearanceMode): void {
    this.state.update((state) => ({ ...state, appearance }));
  }

  updateToken(key: ThemeTokenKey, value: string): void {
    this.state.update((state) => {
      const bucket = state.appearance === 'dark' ? 'dark' : 'light';
      return { ...state, [bucket]: { ...state[bucket], [key]: value } };
    });
  }

  applyAccent(accent: ThemeAccentColor): void {
    this.state.update((state) => applyThemeAccentColor(state, accent));
  }

  setPreset(preset: ThemeState): void {
    this.state.update((state) => ({
      ...preset,
      appearance: state.appearance,
      typography: state.typography,
      light: { ...preset.light },
      dark: { ...preset.dark },
    }));
  }

  setRadius(value: number): void {
    this.state.update((state) => ({ ...state, radius: `${(value / 100).toFixed(3)}rem` }));
  }

  setFontPreset(id: string): void {
    const preset = getFontPreset(id);
    this.state.update((state) => ({
      ...state,
      typography: { ...state.typography, fontPresetId: id, ...preset.stacks },
    }));
  }

  setLetterSpacing(value: number): void {
    this.state.update((state) => ({
      ...state,
      typography: { ...state.typography, letterSpacing: `${(value / 1000).toFixed(3)}em` },
    }));
  }

  reset(): void {
    this.state.set(createDefaultThemeState());
  }

  css(): string {
    return exportThemeCss(this.state());
  }

  private restore(): void {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as Partial<ThemeState>;
      const defaults = createDefaultThemeState();
      this.state.set({
        appearance: stored.appearance === 'dark' ? 'dark' : 'light',
        radius: stored.radius ?? defaults.radius,
        typography: { ...defaults.typography, ...stored.typography },
        light: { ...defaults.light, ...stored.light },
        dark: { ...defaults.dark, ...stored.dark },
      });
    } catch {
      // Ignore malformed or unavailable storage and keep defaults.
    }
  }

  private persist(state: ThemeState): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode); theming still works in-memory.
    }
  }
}
