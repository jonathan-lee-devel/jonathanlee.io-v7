import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, PLATFORM_ID, Service, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_ATTRIBUTE = 'data-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Resolves the active colour theme: an explicit user choice (persisted in
 * localStorage) wins, otherwise the OS preference is followed live.
 * The initial explicit choice is applied before first paint by the inline
 * script in index.html, so this service only reads it back.
 */
@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly preference = signal<Theme | null>(this.readPreference());
  private readonly systemTheme = signal<Theme>(this.watchSystemTheme());

  readonly theme = computed<Theme>(() => this.preference() ?? this.systemTheme());

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.preference.set(theme);
    this.root.setAttribute(THEME_ATTRIBUTE, theme);
    if (this.isBrowser) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Storage unavailable (private mode, blocked): the choice lasts this visit only.
      }
    }
  }

  private readPreference(): Theme | null {
    const value = this.root.getAttribute(THEME_ATTRIBUTE);
    return value === 'light' || value === 'dark' ? value : null;
  }

  private watchSystemTheme(): Theme {
    const query = this.isBrowser ? this.document.defaultView?.matchMedia?.(DARK_QUERY) : undefined;
    if (!query) {
      return 'light';
    }
    query.addEventListener('change', (event) =>
      this.systemTheme.set(event.matches ? 'dark' : 'light'),
    );
    return query.matches ? 'dark' : 'light';
  }
}
