import { describe, expect, it } from 'vitest';
import {
  buildIconRules,
  defaultThemeIcon,
  defaultThemeLabel
} from '../src/lib/components/actions/theme-switcher.js';
import { getTheme, resolveTheme } from '../src/lib/theme/index.js';

describe('theme runtime (no DOM)', () => {
  it('returns explicit themes unchanged and defaults system to light without matchMedia', () => {
    expect(resolveTheme('dark')).toBe('dark');
    expect(resolveTheme('sepia')).toBe('sepia');
    expect(resolveTheme('system')).toBe('light');
  });

  it('falls back to system when there is no document', () => {
    expect(getTheme()).toBe('system');
  });
});

describe('theme switcher helpers', () => {
  it('maps default icons and labels', () => {
    expect(defaultThemeIcon('light')).toBe('sun');
    expect(defaultThemeIcon('dark')).toBe('moon');
    expect(typeof defaultThemeIcon('system')).toBe('object');
    expect(typeof defaultThemeIcon('ocean')).toBe('object');
    expect(defaultThemeLabel('high-contrast')).toBe('High contrast');
  });

  it('builds pre-hydration icon rules and skips unsafe names', () => {
    const css = buildIconRules(['light', 'bad"name'], 'data-theme-preference', 'light', 'cycle');
    expect(css).toContain(':root[data-theme-preference="light"]');
    expect(css).toContain(':root:not([data-theme-preference])');
    expect(css).toContain('.theme-switcher[data-mode="cycle"]');
    expect(css).not.toContain('bad');
  });
});
