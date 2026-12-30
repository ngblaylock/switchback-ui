import type { LocaleConfig, ResolvedDirection, TextDirection } from '../types/config.js';

interface InternalLocaleConfig {
  dir: TextDirection;
  locale: string | undefined;
}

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

/** Returns a reactive read-only snapshot of the configured locale and direction settings. */
export function getLocaleConfig(): Readonly<{
  dir: TextDirection;
  locale: string | undefined;
}> {
  void revision;
  return {
    dir: config.dir,
    locale: config.locale
  };
}

/**
 * Resolves the active BCP 47 locale tag:
 * configured `locale` → `document.documentElement.lang` → `navigator.language` → `'en'`.
 */
export function getLocale(): string {
  void revision;

  if (config.locale) {
    return config.locale;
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
  void revision;

  if (config.dir === 'ltr' || config.dir === 'rtl') {
    return config.dir;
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
