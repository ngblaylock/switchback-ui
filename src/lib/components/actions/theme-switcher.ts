import type { ThemePreference } from '../../theme/index.js';
import type { IconData, IconName } from '../../types/icon.js';

const stroke = (inner: string): IconData => ({
  width: 24,
  height: 24,
  body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${inner}</g>`
});

// Tabler Icons (MIT): device-desktop and palette
const MONITOR_ICON = stroke(
  '<path d="M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M7 20h10m-8-4v4m6-4v4"/>'
);
const PALETTE_ICON = stroke(
  '<path d="M12 21a9 9 0 0 1 0-18c4.97 0 9 3.582 9 8c0 1.06-.474 2.078-1.318 2.828c-.844.75-1.989 1.172-3.182 1.172h-2.5a2 2 0 0 0-1 3.75a1.3 1.3 0 0 1-1 2.25"/><path d="M8.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0m4-3a1 1 0 1 0 2 0a1 1 0 1 0-2 0m4 3a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/>'
);

export const DEFAULT_THEMES: ThemePreference[] = ['light', 'dark', 'system'];

/** Built-in icon for a theme; custom themes fall back to a palette icon. */
export function defaultThemeIcon(theme: ThemePreference): IconName | IconData {
  if (theme === 'light') return 'sun';
  if (theme === 'dark') return 'moon';
  if (theme === 'system') return MONITOR_ICON;
  return PALETTE_ICON;
}

/** Title-cases a theme name (`high-contrast` → `High contrast`). */
export function defaultThemeLabel(theme: ThemePreference): string {
  const words = theme.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const SAFE_NAME = /^[A-Za-z0-9_-]+$/;

/**
 * CSS that shows the correct icon before hydration by matching `<html data-theme-preference>`
 * (or `data-theme-resolved` for `toggle`), which the init script sets before first paint.
 */
export function buildIconRules(
  themes: ThemePreference[],
  attr: string,
  fallback: string,
  mode: string
): string {
  const scope = `.theme-switcher[data-mode="${mode}"]`;
  const rules = themes
    .filter((theme) => SAFE_NAME.test(theme))
    .map(
      (theme) =>
        `:root[${attr}="${theme}"] ${scope} .theme-switcher-icon[data-theme-icon="${theme}"]{display:inline-flex}`
    );
  if (SAFE_NAME.test(fallback)) {
    rules.push(
      `:root:not([${attr}]) ${scope} .theme-switcher-icon[data-theme-icon="${fallback}"]{display:inline-flex}`
    );
  }
  return rules.join('');
}
