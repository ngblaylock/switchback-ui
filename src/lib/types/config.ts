import type { SwitchbackTypeOverrides } from './layout.js';

type ResolveSwitchbackType<K extends string, Default> = K extends keyof SwitchbackTypeOverrides
  ? SwitchbackTypeOverrides[K]
  : Default;

/** Built-in semantic color roles defined by Switchback UI's `$colors` map. */
export type DefaultColorRole = 'accent' | 'brand' | 'danger' | 'info' | 'success' | 'warning';

/**
 * Semantic color role (`brand`, `accent`, `success`, `info`, `warning`, `danger`, or any custom
 * `$colors` role configured via Sass). Can be narrowed via `SwitchbackTypeOverrides['color']`.
 */
export type ColorRole = ResolveSwitchbackType<'color', DefaultColorRole | (string & {})>;

/** Built-in theme names defined by Switchback UI's `$themes` map. */
export type DefaultTheme = 'dark' | 'light';

/**
 * Theme name accepted by theme-aware components and utilities (`'light'`, `'dark'`, or custom
 * `[data-theme="..."]` themes). Can be narrowed via `SwitchbackTypeOverrides['theme']`.
 */
export type ThemeName = ResolveSwitchbackType<'theme', DefaultTheme | (string & {})>;

/** Text direction mode for Switchback UI components (`'auto'` infers from `<html dir>` or locale). */
export type TextDirection = 'auto' | 'ltr' | 'rtl';

/** Resolved concrete text direction (`'ltr'` or `'rtl'`). */
export type ResolvedDirection = 'ltr' | 'rtl';

/** Global BCP 47 locale and text direction configuration passed to `configureLocale(...)`. */
export interface LocaleConfig {
  /**
   * Text direction (`'ltr'`, `'rtl'`, or `'auto'` to infer from `<html dir>` / `locale`).
   * Defaults to `'auto'`.
   */
  dir?: TextDirection;
  /**
   * BCP 47 locale tag used by locale-aware components (e.g. `'en-US'`, `'fr-FR'`, `'ar-SA'`).
   * When omitted, falls back to `document.documentElement.lang`, `navigator.language`, or `'en'`.
   */
  locale?: string;
}
