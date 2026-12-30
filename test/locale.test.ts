import { beforeEach, describe, expect, it } from 'vitest';
import {
  configureLocale,
  getDir,
  getLocale,
  getLocaleConfig,
  isRtl,
  isRtlLocale
} from '../src/lib/config/locale.svelte.js';

describe('locale & RTL configuration', () => {
  beforeEach(() => {
    configureLocale({ locale: undefined, dir: 'auto' });
  });

  it('defaults to auto direction and runtime locale fallback', () => {
    const expectedFallback =
      typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';
    expect(getLocaleConfig()).toEqual({ dir: 'auto', locale: undefined });
    expect(getLocale()).toBe(expectedFallback);
    expect(getDir()).toBe('ltr');
    expect(isRtl()).toBe(false);
  });

  it('infers RTL automatically from BCP 47 RTL locales when dir is auto', () => {
    for (const locale of ['ar', 'ar-SA', 'he', 'he-IL', 'fa-IR', 'ur-PK', 'ku-Arab']) {
      expect(isRtlLocale(locale)).toBe(true);
      configureLocale({ locale, dir: 'auto' });
      expect(getLocale()).toBe(locale);
      expect(getDir()).toBe('rtl');
      expect(isRtl()).toBe(true);
    }

    for (const locale of ['en-US', 'fr-FR', 'es', 'ja-JP', 'zh-Hans']) {
      expect(isRtlLocale(locale)).toBe(false);
      configureLocale({ locale, dir: 'auto' });
      expect(getDir()).toBe('ltr');
      expect(isRtl()).toBe(false);
    }
  });

  it('respects explicit ltr/rtl direction overrides regardless of locale', () => {
    configureLocale({ locale: 'en-US', dir: 'rtl' });
    expect(getLocale()).toBe('en-US');
    expect(getDir()).toBe('rtl');
    expect(isRtl()).toBe(true);

    configureLocale({ locale: 'ar-SA', dir: 'ltr' });
    expect(getLocale()).toBe('ar-SA');
    expect(getDir()).toBe('ltr');
    expect(isRtl()).toBe(false);
  });
});
