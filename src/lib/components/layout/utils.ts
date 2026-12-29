import type { Responsive } from '../../types/layout.js';

/** Prepends a Bootstrap 6-style breakpoint prefix (`md:col-6`), omitting it for `xs`. */
export function prefixBreakpoint(breakpoint: string, className: string): string {
  return breakpoint === 'xs' || breakpoint === '' ? className : `${breakpoint}:${className}`;
}

/** Converts a single value or responsive breakpoint map into a list of CSS classes. */
export function resolveResponsive<T extends string | number>(
  value: T | Responsive<T> | undefined,
  format: (val: T, breakpoint: string) => string | null
): string[] {
  if (value === undefined) return [];

  if (typeof value !== 'object' || value === null) {
    const cls = format(value, 'xs');
    return cls ? [cls] : [];
  }

  const classes: string[] = [];
  for (const [breakpoint, entry] of Object.entries(value)) {
    if (entry === undefined || entry === null) continue;
    const cls = format(entry as T, breakpoint);
    if (cls) classes.push(cls);
  }
  return classes;
}
