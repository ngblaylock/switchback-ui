import type { ThemeName } from '../types/config.js';

/** Theme preference: any configured theme name, or `'system'` to follow `prefers-color-scheme`. */
export type ThemePreference = ThemeName | 'system';

/** Default `localStorage` key shared by `<ThemeSwitcher>` and the documented init script. */
export const DEFAULT_THEME_STORAGE_KEY = 'switchback-theme';

/** Name of the `window` event dispatched whenever `setTheme()` applies a theme. */
export const THEME_CHANGE_EVENT = 'switchback:themechange';

export interface ThemeOptions {
  /** `localStorage` key (defaults to `'switchback-theme'`). Pass `null` to disable persistence. */
  storageKey?: string | null;
  /** Element receiving `data-theme*` attributes (defaults to `<html>`). */
  target?: HTMLElement | null;
}

export interface ThemeChangeDetail {
  /** The theme preference that was applied (may be `'system'`). */
  theme: ThemePreference;
  /** The effective theme (`'system'` resolved to `'light'` or `'dark'`). */
  resolved: ThemeName;
  /** Element the theme was applied to. */
  target: HTMLElement;
}

const DARK_QUERY = '(prefers-color-scheme: dark)';

function getRoot(): HTMLElement | null {
  return typeof document === 'undefined' ? null : document.documentElement;
}

function getTarget(options?: ThemeOptions): HTMLElement | null {
  return options?.target ?? getRoot();
}

function isRoot(target: HTMLElement): boolean {
  return target === getRoot();
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    // Storage unavailable (private mode, sandboxed iframe, etc.)
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (private mode, sandboxed iframe, etc.)
  }
}

/** Resolves `'system'` to `'light'` or `'dark'` using `prefers-color-scheme`. */
export function resolveTheme(theme: ThemePreference): ThemeName {
  if (theme !== 'system') return theme;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light';
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/**
 * Reads the current theme preference. Order: `data-theme-preference` on the target, then
 * `localStorage` (document root only), then a hard-coded `data-theme`, then `'system'`.
 */
export function getTheme(options?: ThemeOptions): ThemePreference {
  const target = getTarget(options);
  if (!target) return 'system';

  const preference = target.dataset.themePreference;
  if (preference) return preference;

  const storageKey =
    options?.storageKey === undefined ? DEFAULT_THEME_STORAGE_KEY : options.storageKey;
  if (storageKey !== null && isRoot(target)) {
    const stored = readStorage(storageKey);
    if (stored) return stored;
  }

  return target.dataset.theme || 'system';
}

/** Writes `data-theme`, `data-theme-preference`, and `data-theme-resolved` without persisting. */
export function applyTheme(theme: ThemePreference, options?: ThemeOptions): ThemeName {
  const resolved = resolveTheme(theme);
  const target = getTarget(options);
  if (target) {
    target.dataset.theme = theme;
    target.dataset.themePreference = theme;
    target.dataset.themeResolved = resolved;
  }
  return resolved;
}

/** Applies a theme, persists it (unless `storageKey` is `null`), and notifies subscribers. */
export function setTheme(theme: ThemePreference, options?: ThemeOptions): void {
  const target = getTarget(options);
  if (!target) return;

  const resolved = applyTheme(theme, options);
  const storageKey =
    options?.storageKey === undefined
      ? isRoot(target)
        ? DEFAULT_THEME_STORAGE_KEY
        : null
      : options.storageKey;
  if (storageKey !== null) writeStorage(storageKey, theme);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<ThemeChangeDetail>(THEME_CHANGE_EVENT, {
        detail: { theme, resolved, target }
      })
    );
  }
}

/**
 * Subscribes to theme changes from `setTheme()`, other tabs (`storage` event), and OS color
 * scheme changes while the preference is `'system'`. Returns an unsubscribe function.
 */
export function onThemeChange(
  callback: (theme: ThemePreference, resolved: ThemeName) => void,
  options?: ThemeOptions
): () => void {
  const target = getTarget(options);
  if (!target || typeof window === 'undefined') return () => {};

  const storageKey =
    options?.storageKey === undefined
      ? isRoot(target)
        ? DEFAULT_THEME_STORAGE_KEY
        : null
      : options.storageKey;

  const onCustom = (event: Event) => {
    const detail = (event as CustomEvent<ThemeChangeDetail>).detail;
    if (detail.target === target) callback(detail.theme, detail.resolved);
  };

  const onStorage = (event: StorageEvent) => {
    if (storageKey === null || event.key !== storageKey) return;
    const theme = event.newValue || 'system';
    callback(theme, applyTheme(theme, options));
  };

  const media = typeof window.matchMedia === 'function' ? window.matchMedia(DARK_QUERY) : null;
  const onMedia = () => {
    if (getTheme(options) !== 'system') return;
    callback('system', applyTheme('system', options));
  };

  window.addEventListener(THEME_CHANGE_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  media?.addEventListener('change', onMedia);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
    media?.removeEventListener('change', onMedia);
  };
}
