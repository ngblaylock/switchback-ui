import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { ThemePreference } from '../theme/index.js';
import type { ButtonColor, ButtonSize, ButtonVariant } from './button.js';
import type { IconData, IconName } from './icon.js';

export type { ThemePreference };

/** Layout of `<ThemeSwitcher>`: `cycle` (one button), `segmented` (one button per theme), or `toggle` (two themes). */
export type ThemeSwitcherMode = 'cycle' | 'segmented' | 'toggle';

/** Context passed to the optional `children` snippet for each theme. */
export interface ThemeSwitcherItem {
  /** `true` when this theme is the current preference (or the effective theme in `toggle` mode). */
  active: boolean;
  /** Icon resolved from `icons` (or the built-in default). */
  icon: IconName | IconData;
  /** Human-readable label resolved from `labels` (or generated from the theme name). */
  label: string;
  /** Theme name this item represents. */
  theme: ThemePreference;
}

export interface ThemeSwitcherProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class' | 'onchange'
> {
  /** Replaces the default icon (and label in `segmented` mode) rendered for each theme. */
  children?: Snippet<[ThemeSwitcherItem]>;
  /** Additional CSS classes merged onto the root element. */
  class?: ClassValue;
  /** Button color role (defaults to `'surface'`). */
  color?: ButtonColor;
  /** Per-theme icon overrides; unspecified themes use built-in icons (`sun`, `moon`, monitor, palette). */
  icons?: Partial<Record<ThemePreference, IconName | IconData>>;
  /** Accessible name for the control (defaults to `'Color theme'`). */
  label?: string;
  /** Per-theme label overrides; unspecified themes use a title-cased theme name. */
  labels?: Partial<Record<ThemePreference, string>>;
  /** Layout mode (defaults to `'cycle'`). */
  mode?: ThemeSwitcherMode;
  /** Called after the user picks a theme. */
  onchange?: (theme: ThemePreference) => void;
  /** Bindable reference to the root element. */
  ref?: HTMLElement | null;
  /** Control height tier (defaults to `'md'`). */
  size?: ButtonSize;
  /**
   * `localStorage` key (defaults to `'switchback-theme'`). Must match the init script. Pass `null`
   * to disable persistence; this is the default when `target` is set.
   */
  storageKey?: string | null;
  /** Element receiving `data-theme*` attributes (defaults to `<html>`). Use for scoped demos. */
  target?: HTMLElement | null;
  /** Themes offered, in order (defaults to `['light', 'dark', 'system']`). Include custom theme names. */
  themes?: ThemePreference[];
  /** Bindable current theme preference. */
  value?: ThemePreference;
  /** Button visual variant (defaults to `'ghost'`). */
  variant?: ButtonVariant;
}
