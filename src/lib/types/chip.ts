import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Chip`. */
export type DefaultChipColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type ChipColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Chip color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['chipColor']`) is configured.
 */
export type ChipColor = ResolveSwitchbackType<
  'chipColor',
  [ChipColorOverride] extends [never]
    ? DefaultChipColor | (string & {})
    : 'inverse' | 'surface' | ChipColorOverride
>;

/** HTML element tag supported by `Chip`. */
export type ChipElementTag = keyof HTMLElementTagNameMap;

/** Chip size tier (`'sm'`, `'md'` default, or `'lg'`). */
export type ChipSize = 'sm' | 'md' | 'lg';

/** Visual style treatment (`'solid'` default, `'subtle'` tinted fill, or `'outline'`). */
export type ChipVariant = 'solid' | 'subtle' | 'outline';

export interface ChipProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class' | 'onclick'
> {
  /** HTML element tag override when not auto-promoted to `<button>` or `<a>`. */
  as?: ChipElementTag;
  /** Chip contents (text or composed `<Icon>` / `<Avatar>` elements). */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.chip` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: ChipColor;
  /** Disables interaction and dismissal, reducing opacity. */
  disabled?: boolean;
  /** Accessible `aria-label` for the trailing dismiss button when `ondismiss` is provided (defaults to `'Remove'`). */
  dismissLabel?: string;
  /** Makes the chip a link (`<a>`). When combined with `ondismiss`, renders an inner link sibling to avoid nested interactive elements. */
  href?: string;
  /** Click handler. Automatically promotes a non-dismissible chip to a native `<button type="button">`. */
  onclick?: (event: MouseEvent) => void;
  /** Callback fired when the trailing dismiss button is clicked. Providing this prop automatically shows the close button. */
  ondismiss?: (event: MouseEvent) => void;
  /** Bindable reference to the rendered root DOM element. */
  ref?: HTMLElement | null;
  /**
   * Bindable pressed/selected state for toggle/filter chips.
   * When provided (boolean), renders `aria-pressed` and toggles on click.
   */
  selected?: boolean;
  /** Inline size tier (`'sm'`, `'md'` default, or `'lg'`). */
  size?: ChipSize;
  /** Visual variant (`'solid'` default, `'subtle'`, or `'outline'`). */
  variant?: ChipVariant;
}
