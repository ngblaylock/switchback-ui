import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Badge`. */
export type DefaultBadgeColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type BadgeColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Badge color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['badgeColor']`) is configured.
 */
export type BadgeColor = ResolveSwitchbackType<
  'badgeColor',
  [BadgeColorOverride] extends [never]
    ? DefaultBadgeColor | (string & {})
    : 'inverse' | 'surface' | BadgeColorOverride
>;

/** HTML element tag supported by `Badge`. */
export type BadgeElementTag = keyof HTMLElementTagNameMap;

/** Badge size tier (`'sm'`, `'md'` default, or `'lg'`). */
export type BadgeSize = 'sm' | 'md' | 'lg';

/** Visual style treatment (`'solid'` default, `'subtle'` tinted fill, or `'outline'`). */
export type BadgeVariant = 'solid' | 'subtle' | 'outline';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'span'`). */
  as?: BadgeElementTag;
  /** Badge contents (text, count, or `<Icon>`). Omit when using `dot`. */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.badge` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: BadgeColor;
  /** Renders a compact circular status dot instead of a text container. */
  dot?: boolean;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Compact inline size tier (`'sm'`, `'md'` default, or `'lg'`). */
  size?: BadgeSize;
  /** Visual variant (`'solid'` default, `'subtle'`, or `'outline'`). */
  variant?: BadgeVariant;
}
