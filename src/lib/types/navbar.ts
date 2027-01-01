import type { Snippet } from 'svelte';
import type {
  ClassValue,
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes
} from 'svelte/elements';
import type { Breakpoint, ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Navbar`. */
export type DefaultNavbarColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type NavbarColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Navbar color role (`'surface'` default, `'inverse'`, core semantic roles, or any
 * custom `$colors` role configured via Sass). Automatically narrows when
 * `SwitchbackTypeOverrides['color']` (or `SwitchbackTypeOverrides['navbarColor']`) is set.
 */
export type NavbarColor = ResolveSwitchbackType<
  'navbarColor',
  [NavbarColorOverride] extends [never]
    ? DefaultNavbarColor | (string & {})
    : 'inverse' | 'surface' | NavbarColorOverride
>;

/** Elevation shadow tier supported by `Navbar`. */
export type NavbarElevation = 0 | 1 | 2 | 3 | 4;

/** Breakpoint at which `Navbar` expands inline (`true` always expanded, `false` always collapsed). */
export type NavbarExpand = boolean | Breakpoint;

/** Positioning mode for `Navbar`. */
export type NavbarPlacement = 'fixed-bottom' | 'fixed-top' | 'static' | 'sticky';

/** Height and padding density tier for `Navbar`. */
export type NavbarSize = 'lg' | 'md' | 'sm';

/** Visual surface treatment for `Navbar`. */
export type NavbarVariant = 'solid' | 'subtle';

/** HTML element tag supported by `Navbar` subcomponents. */
export type NavbarElementTag = keyof HTMLElementTagNameMap;

export interface NavbarProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** Root element tag (`'nav'` default or `'header'`). */
  as?: 'header' | 'nav';
  /** Adds a subtle divider border on the bottom edge (or top edge for `fixed-bottom`). */
  bordered?: boolean;
  /** Navbar content (`Container`, `Navbar.Brand`, `Navbar.Toggler`, `Navbar.Collapse`, etc.). */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar` classes. */
  class?: ClassValue;
  /** Color role (`'surface'` default, `'inverse'`, or semantic role). */
  color?: NavbarColor;
  /** Shadow elevation tier (`0`–`4`, default `0`). */
  elevation?: NavbarElevation;
  /** Breakpoint where the collapse region expands inline (default `'lg'`). */
  expand?: NavbarExpand;
  /** Accessible landmark name (`aria-label`) when rendered as `<nav>`. */
  label?: string;
  /** Controls the mobile collapse menu visibility (`$bindable`). */
  open?: boolean;
  /** Positioning mode (`'static'` default, `'sticky'`, `'fixed-top'`, or `'fixed-bottom'`). */
  placement?: NavbarPlacement;
  /**
   * Automatically measures the navbar height and writes `--s-navbar-offset` on `:root`
   * while `placement` is `'sticky'` or `'fixed-top'` (useful for coordinating sticky sidebars).
   */
  publishOffset?: boolean;
  /** Bindable reference to the rendered root element. */
  ref?: HTMLElement | null;
  /** Height and padding density (`'sm'`, `'md'` default, or `'lg'`). */
  size?: NavbarSize;
  /** Surface variant (`'solid'` default or `'subtle'`). */
  variant?: NavbarVariant;
}

interface NavbarBrandCommonProps {
  /** Brand text, logo, or icon content. */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar-brand`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}

export type NavbarBrandAsAnchorProps = NavbarBrandCommonProps &
  Omit<HTMLAnchorAttributes, keyof NavbarBrandCommonProps | 'href'> & {
    /** Defaults to `'a'` when `href` is provided. */
    as?: 'a';
    /** Destination URL for the brand link. */
    href: string;
  };

export type NavbarBrandAsElementProps = NavbarBrandCommonProps &
  Omit<HTMLAttributes<HTMLElement>, keyof NavbarBrandCommonProps> & {
    /** Custom HTML element tag (defaults to `'span'`). */
    as?: Exclude<NavbarElementTag, 'a'>;
    /** Omit `href` when rendering a non-anchor brand element. */
    href?: undefined;
  };

export type NavbarBrandProps = NavbarBrandAsAnchorProps | NavbarBrandAsElementProps;

export interface NavbarTogglerProps extends Omit<
  HTMLButtonAttributes,
  'aria-controls' | 'aria-expanded' | 'aria-label' | 'children' | 'class' | 'type'
> {
  /** Optional custom icon/content overriding the built-in `menu`/`close` icon. */
  children?: Snippet<[{ open: boolean }]>;
  /** Additional CSS classes merged after `.navbar-toggler`. */
  class?: ClassValue;
  /** Accessible name (`aria-label`) for the toggle button. */
  label?: string;
  /** Bindable reference to the rendered `<button>` element. */
  ref?: HTMLButtonElement | null;
}

export interface NavbarCollapseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'id'
> {
  /** Collapsible navigation content (`Navbar.Nav`, actions, forms, `<Spacer />`, etc.). */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar-collapse`. */
  class?: ClassValue;
  /** Optional DOM `id` override (defaults to the navbar context's generated ID). */
  id?: string;
  /** Bindable reference to the rendered `.navbar-collapse` element. */
  ref?: HTMLDivElement | null;
}

export interface NavbarNavProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'ul'`). */
  as?: NavbarElementTag;
  /** Navigation items (`Navbar.Link`, dropdown triggers, etc.). */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar-nav`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}

interface NavbarLinkCommonProps {
  /** Marks the link as the current page (`aria-current="page"`). */
  active?: boolean;
  /** Link label and optional inline `<Icon>` or `<Badge>`. */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar-link`. */
  class?: ClassValue;
  /** Automatically closes the mobile collapse menu when clicked (default `true`). */
  closeOnClick?: boolean;
  /** Disables interaction and applies muted styling. */
  disabled?: boolean;
  /** Bindable reference to the rendered `<a>` or `<button>` element. */
  ref?: HTMLElement | null;
}

export type NavbarLinkAsAnchorProps = NavbarLinkCommonProps &
  Omit<HTMLAnchorAttributes, keyof NavbarLinkCommonProps | 'href'> & {
    /** Destination URL (renders `<a>` inside `<li>`). */
    href: string;
  };

export type NavbarLinkAsButtonProps = NavbarLinkCommonProps &
  Omit<HTMLButtonAttributes, keyof NavbarLinkCommonProps> & {
    /** Omit `href` to render a `<button type="button">` inside `<li>`. */
    href?: undefined;
  };

export type NavbarLinkProps = NavbarLinkAsAnchorProps | NavbarLinkAsButtonProps;

export interface NavbarTextProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'span'`). */
  as?: NavbarElementTag;
  /** Non-link text or inline metadata content. */
  children?: Snippet;
  /** Additional CSS classes merged after `.navbar-text`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}
