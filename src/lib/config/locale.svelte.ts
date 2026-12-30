import { getContext, hasContext, setContext } from 'svelte';
import type { LocaleConfig, ResolvedDirection, TextDirection } from '../types/config.js';

interface InternalLocaleConfig {
  dir: TextDirection;
  locale: string | undefined;
}

const LOCALE_CONTEXT_KEY = Symbol('switchback-locale');

const RTL_LANGUAGES = new Set([
  'ar',
  'arc',
  'dv',
  'fa',
  'he',
  'iw',
  'khw',
  'ks',
  'ps',
  'sd',
  'ug',
  'ur',
  'yi'
]);

const RTL_SCRIPTS = new Set(['adlm', 'arab', 'hebr', 'nkoo', 'syrc', 'thaa']);

const config: InternalLocaleConfig = {
  dir: 'auto',
  locale: undefined
};

let revision = $state(0);

function bumpRevision(): void {
  revision += 1;
}

function getActiveLocaleConfig(): InternalLocaleConfig {
  try {
    if (hasContext(LOCALE_CONTEXT_KEY)) {
      return getContext<InternalLocaleConfig>(LOCALE_CONTEXT_KEY);
    }
  } catch {
    // Called outside component initialization — fall back to global config
  }
  void revision;
  return config;
}

/**
 * Returns `true` if a BCP 47 locale tag uses a right-to-left script or language
 * (e.g. `'ar'`, `'ar-SA'`, `'he'`, `'fa-IR'`, `'ur'`, `'ku-Arab'`).
 */
export function isRtlLocale(locale: string): boolean {
  const trimmed = locale.trim();
  if (!trimmed) return false;

  if (typeof Intl !== 'undefined' && typeof Intl.Locale === 'function') {
    try {
      const intlLocale = new Intl.Locale(trimmed) as Intl.Locale & {
        getTextInfo?: () => { direction?: string };
        textInfo?: { direction?: string };
      };
      const direction = intlLocale.getTextInfo?.().direction ?? intlLocale.textInfo?.direction;
      if (direction === 'rtl') return true;
      if (direction === 'ltr') return false;
    } catch {
      // Fall through to subtag detection for non-standard tags
    }
  }

  const subtags = trimmed.toLowerCase().split(/[-_]/);
  const language = subtags[0];
  if (language && RTL_LANGUAGES.has(language)) {
    return true;
  }

  for (const subtag of subtags.slice(1)) {
    if (subtag.length === 4 && RTL_SCRIPTS.has(subtag)) {
      return true;
    }
  }

  return false;
}

/**
 * Configures Switchback UI's global BCP 47 locale and text direction (`'ltr'`, `'rtl'`, or `'auto'`).
 *
 * When using `switchback-ui/vite` with `locale` or `dir`, this is called automatically via
 * `virtual:switchback/config` before your app renders.
 *
 * **SSR safety:** Do not call this per-request on the server, as it updates module-level defaults
 * shared across concurrent requests. Use `setLocaleContext()` inside your root `+layout.svelte`
 * for per-request or per-subtree locale overrides.
 */
export function configureLocale(options: LocaleConfig): void {
  if ('locale' in options) {
    config.locale = options.locale?.trim() || undefined;
  }
  if ('dir' in options && options.dir !== undefined) {
    config.dir = options.dir;
  }
  bumpRevision();
}

/**
 * Registers an SSR-safe, reactive locale and text direction context for the current component
 * subtree without mutating module-level defaults. Call during component initialization
 * (e.g. in a root `+layout.svelte` for per-request server-rendered locales).
 */
export function setLocaleContext(options: LocaleConfig): Readonly<{
  dir: TextDirection;
  locale: string | undefined;
}> {
  const state = $state<InternalLocaleConfig>({
    dir: options.dir ?? config.dir,
    locale: 'locale' in options ? options.locale?.trim() || undefined : config.locale
  });
  setContext(LOCALE_CONTEXT_KEY, state);
  return state;
}

/** Returns a reactive read-only snapshot of the active locale and direction settings. */
export function getLocaleConfig(): Readonly<{
  dir: TextDirection;
  locale: string | undefined;
}> {
  const active = getActiveLocaleConfig();
  return {
    dir: active.dir,
    locale: active.locale
  };
}

/**
 * Resolves the active BCP 47 locale tag:
 * context/configured `locale` → `document.documentElement.lang` → `navigator.language` → `'en'`.
 */
export function getLocale(): string {
  const active = getActiveLocaleConfig();

  if (active.locale) {
    return active.locale;
  }

  if (typeof document !== 'undefined') {
    const htmlLang = document.documentElement?.lang?.trim();
    if (htmlLang) return htmlLang;
  }

  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language;
  }

  return 'en';
}

/**
 * Resolves the active text direction (`'ltr'` or `'rtl'`):
 * explicit `dir` → `<html dir>` (when `dir` is `'auto'`) → locale script inference → `'ltr'`.
 */
export function getDir(): ResolvedDirection {
  const active = getActiveLocaleConfig();

  if (active.dir === 'ltr' || active.dir === 'rtl') {
    return active.dir;
  }

  if (typeof document !== 'undefined') {
    const htmlDir = document.documentElement?.dir?.trim().toLowerCase();
    if (htmlDir === 'ltr' || htmlDir === 'rtl') {
      return htmlDir;
    }
  }

  return isRtlLocale(getLocale()) ? 'rtl' : 'ltr';
}

/** Returns `true` when Switchback UI's resolved text direction is `'rtl'`. */
export function isRtl(): boolean {
  return getDir() === 'rtl';
}

/* __SWITCHBACK_CONFIG_BOOTSTRAP__ */
