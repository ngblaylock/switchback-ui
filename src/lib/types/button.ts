import type { Snippet } from 'svelte';
import type {
  ClassValue,
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes
} from 'svelte/elements';
import type { IconData, IconName } from './icon.js';
import type { SwitchbackTypeOverrides } from './layout.js';

type ResolveSwitchbackType<K extends string, Default> = K extends keyof SwitchbackTypeOverrides
  ? SwitchbackTypeOverrides[K]
  : Default;

/** Built-in color roles supported by `Button` and `IconButton`. */
export type DefaultButtonColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type ColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Button color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['buttonColor']`) is configured.
 */
export type ButtonColor = ResolveSwitchbackType<
  'buttonColor',
  [ColorOverride] extends [never]
    ? DefaultButtonColor | (string & {})
    : 'inverse' | 'surface' | ColorOverride
>;

/** Button size aligned 1:1 with `--s-control-height-{sm,md,lg}` (`28px`, `36px`, `44px`). */
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Visual style treatment (`solid` filled, Bootstrap-style `outline`, or Vuetify-style `ghost`). */
export type ButtonVariant = 'solid' | 'outline' | 'ghost';

/** HTML element tag supported by polymorphic `as` overrides. */
export type ButtonElementTag = keyof HTMLElementTagNameMap;

interface ButtonCommonProps {
  /** Additional CSS classes merged after Switchback's `.button` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: ButtonColor;
  /** Disables user interaction and applies disabled styling. */
  disabled?: boolean;
  /** Shows a width-preserving centered loading spinner, sets `aria-busy="true"`, and disables interaction. */
  loading?: boolean;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Control height tier matching form inputs (`'sm'` = 28px, `'md'` = 36px, `'lg'` = 44px). */
  size?: ButtonSize;
  /** Visual variant (`'solid'` default, `'outline'`, or `'ghost'`). */
  variant?: ButtonVariant;
}

export type ButtonAsButtonProps = ButtonCommonProps &
  Omit<HTMLButtonAttributes, keyof ButtonCommonProps | 'children'> & {
    /** HTML element tag to render (defaults to `'button'`). */
    as?: 'button';
    /** Button contents (text, `<Icon>`, or arbitrary markup). */
    children?: Snippet;
    /** Omit `href` to render a native `<button>`. */
    href?: undefined;
  };

export type ButtonAsAnchorProps = ButtonCommonProps &
  Omit<HTMLAnchorAttributes, keyof ButtonCommonProps | 'children' | 'href'> & {
    /** HTML element tag to render (defaults to `'a'` when `href` is set). */
    as?: 'a';
    /** Link button contents (text, `<Icon>`, or arbitrary markup). */
    children?: Snippet;
    /** Renders a polymorphic `<a>` element styled as a button. */
    href: string;
  };

export type ButtonAsElementProps = ButtonCommonProps &
  Omit<HTMLAttributes<HTMLElement>, keyof ButtonCommonProps | 'children'> & {
    /** Custom HTML element tag to render (e.g. `'label'` or `'span'`). */
    as: Exclude<ButtonElementTag, 'button' | 'a'>;
    /** Element contents (text, `<Icon>`, or arbitrary markup). */
    children?: Snippet;
    /** Omit `href` when rendering a custom element tag. */
    href?: undefined;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps | ButtonAsElementProps;

interface IconButtonCommonProps extends ButtonCommonProps {
  /** Disallowed on `IconButton`; pass the icon via the `icon` prop instead. */
  children?: never;
  /** Icon rendered inside the button (`"close"`, `"mdi:home"`, built-in slot, or `IconData`). */
  icon: IconName | IconData;
  /** Required WCAG 2.2 accessible name wired to `aria-label`. */
  label: string;
}

export type IconButtonAsButtonProps = IconButtonCommonProps &
  Omit<HTMLButtonAttributes, keyof IconButtonCommonProps | 'aria-label'> & {
    /** HTML element tag to render (defaults to `'button'`). */
    as?: 'button';
    /** Omit `href` to render a native `<button>`. */
    href?: undefined;
  };

export type IconButtonAsAnchorProps = IconButtonCommonProps &
  Omit<HTMLAnchorAttributes, keyof IconButtonCommonProps | 'aria-label' | 'href'> & {
    /** HTML element tag to render (defaults to `'a'` when `href` is set). */
    as?: 'a';
    /** Renders a polymorphic `<a>` element styled as an icon button. */
    href: string;
  };

export type IconButtonAsElementProps = IconButtonCommonProps &
  Omit<HTMLAttributes<HTMLElement>, keyof IconButtonCommonProps | 'aria-label'> & {
    /** Custom HTML element tag to render (e.g. `'label'` or `'span'`). */
    as: Exclude<ButtonElementTag, 'button' | 'a'>;
    /** Omit `href` when rendering a custom element tag. */
    href?: undefined;
  };

export type IconButtonProps =
  IconButtonAsButtonProps | IconButtonAsAnchorProps | IconButtonAsElementProps;
