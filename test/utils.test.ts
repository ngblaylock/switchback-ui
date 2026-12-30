import { describe, expect, it } from 'vitest';
import { buildButtonClasses } from '../src/lib/components/actions/utils.js';
import { prefixBreakpoint, resolveResponsive } from '../src/lib/components/layout/utils.js';

describe('layout utils', () => {
  it('prefixes breakpoints omitting xs and empty strings', () => {
    expect(prefixBreakpoint('xs', 'col-6')).toBe('col-6');
    expect(prefixBreakpoint('', 'col-6')).toBe('col-6');
    expect(prefixBreakpoint('md', 'col-6')).toBe('md:col-6');
    expect(prefixBreakpoint('2xl', 'gap-4')).toBe('2xl:gap-4');
  });

  it('resolves scalar and responsive breakpoint maps', () => {
    expect(resolveResponsive(undefined, (val, bp) => prefixBreakpoint(bp, `gap-${val}`))).toEqual(
      []
    );
    expect(resolveResponsive(3, (val, bp) => prefixBreakpoint(bp, `gap-${val}`))).toEqual([
      'gap-3'
    ]);
    expect(
      resolveResponsive({ xs: 2, md: 4, lg: undefined }, (val, bp) =>
        prefixBreakpoint(bp, `gap-${val}`)
      )
    ).toEqual(['gap-2', 'md:gap-4']);
  });
});

describe('buildButtonClasses', () => {
  it('omits default surface, solid, and md modifiers and merges custom classes last', () => {
    expect(
      buildButtonClasses({
        color: 'surface',
        size: 'md',
        variant: 'solid'
      })
    ).toEqual(['button', undefined, undefined, undefined, undefined, undefined]);

    expect(
      buildButtonClasses({
        className: 'rounded-pill',
        color: 'brand',
        iconOnly: true,
        size: 'lg',
        variant: 'ghost'
      })
    ).toEqual([
      'button',
      'button-icon',
      'button-brand',
      'button-ghost',
      'button-lg',
      'rounded-pill'
    ]);
  });
});
