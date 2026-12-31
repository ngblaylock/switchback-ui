import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Card`. */
export type DefaultCardColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type CardColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Card color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['cardColor']`) is configured.
 */
export type CardColor = ResolveSwitchbackType<
  'cardColor',
  [CardColorOverride] extends [never]
    ? DefaultCardColor | (string & {})
    : 'inverse' | 'surface' | CardColorOverride
>;

/** Elevation shadow level (`0` = flat/none, `1`–`4` = `--s-elevation-1`..`--s-elevation-4`). */
export type CardElevation = 0 | 1 | 2 | 3 | 4;

/** Visual style treatment (`'solid'` default, or `'subtle'` tinted surface). */
export type CardVariant = 'solid' | 'subtle';

/** HTML element tag supported by `Card` and its subcomponents. */
export type CardElementTag = keyof HTMLElementTagNameMap;

interface CardCommonProps {
  /** Card contents (typically `Card.Header`, `Card.Media`, `Card.Body`, and `Card.Footer`). */
  children?: Snippet;
  /** Additional CSS classes merged after `.card` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: CardColor;
  /** Elevation shadow tier (`0` default, or `1`–`4`). */
  elevation?: CardElevation;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Visual variant (`'solid'` default, or `'subtle'`). */
  variant?: CardVariant;
}

export type CardAsElementProps = CardCommonProps &
  Omit<HTMLAttributes<HTMLElement>, keyof CardCommonProps | 'href'> & {
    /** HTML element tag to render (defaults to `'div'`). */
    as?: Exclude<CardElementTag, 'a'>;
    /** Omit `href` to render a container element. */
    href?: undefined;
  };

export type CardAsAnchorProps = CardCommonProps &
  Omit<HTMLAnchorAttributes, keyof CardCommonProps | 'href'> & {
    /** HTML element tag to render (defaults to `'a'` when `href` is set). */
    as?: 'a';
    /** Renders a polymorphic `<a>` element styled as an interactive card. */
    href: string;
  };

export type CardProps = CardAsAnchorProps | CardAsElementProps;

interface CardSectionBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: CardElementTag;
  /** Section contents. */
  children?: Snippet;
  /** Additional CSS classes merged after the section's base class. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}

export interface CardBodyProps extends CardSectionBaseProps {}
export interface CardFooterProps extends CardSectionBaseProps {}
export interface CardHeaderProps extends CardSectionBaseProps {}
export interface CardMediaProps extends CardSectionBaseProps {}
