import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { IconSource } from './icon.js';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Alert`. */
export type DefaultAlertColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type AlertColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Alert color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['alertColor']`) is configured.
 *
 * Contextual roles (`'danger'`, `'info'`, `'success'`, `'warning'`) render their matching
 * built-in icon slot by default; regular colors render without an icon unless `icon` is provided.
 */
export type AlertColor = ResolveSwitchbackType<
  'alertColor',
  [AlertColorOverride] extends [never]
    ? DefaultAlertColor | (string & {})
    : 'inverse' | 'surface' | AlertColorOverride
>;

/** Contextual alert roles that automatically include a default status icon and ARIA live role. */
export type AlertContextualColor = 'danger' | 'info' | 'success' | 'warning';

/** HTML element tag supported by `Alert`. */
export type AlertElementTag = keyof HTMLElementTagNameMap;

export interface AlertProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class' | 'title'
> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: AlertElementTag;
  /** Alert body content. */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.alert` classes. */
  class?: ClassValue;
  /**
   * Color role (`'surface'` default, `'inverse'`, semantic roles, or custom `$colors`).
   * `'danger'`, `'info'`, `'success'`, and `'warning'` automatically display their matching icon.
   */
  color?: AlertColor;
  /** Accessible `aria-label` for the dismiss button when `ondismiss` is provided (defaults to `'Dismiss alert'`). */
  dismissLabel?: string;
  /**
   * Overrides the leading icon. Pass an `IconName`, `IconData`, or `Snippet` to show a custom icon
   * on any color, or `false` to suppress the automatic icon on contextual alerts.
   */
  icon?: IconSource | false;
  /** Callback fired when the user clicks the dismiss button. Providing this prop automatically shows the close button. */
  ondismiss?: (event: MouseEvent) => void;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Optional bold lead-in heading rendered above the body content. */
  title?: string | Snippet;
}
