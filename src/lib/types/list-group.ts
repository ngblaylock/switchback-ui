import type { Snippet } from 'svelte';
import type {
  ClassValue,
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes
} from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `ListGroup.Item`. */
export type DefaultListGroupColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type ListGroupColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * List group item color role (`'surface'` default, `'inverse'`, core semantic roles, or any
 * custom `$colors` role configured via Sass). Automatically narrows when
 * `SwitchbackTypeOverrides['color']` (or `SwitchbackTypeOverrides['listGroupColor']`) is set.
 */
export type ListGroupColor = ResolveSwitchbackType<
  'listGroupColor',
  [ListGroupColorOverride] extends [never]
    ? DefaultListGroupColor | (string & {})
    : 'inverse' | 'surface' | ListGroupColorOverride
>;

/** HTML element tag supported by `ListGroup` and its subcomponents. */
export type ListGroupElementTag = keyof HTMLElementTagNameMap;

/** Visual density tier (`'sm'`, `'md'` default, or `'lg'`). */
export type ListGroupSize = 'sm' | 'md' | 'lg';

/** Visual style treatment for colored or active items (`'subtle'` default or `'solid'`). */
export type ListGroupVariant = 'solid' | 'subtle';

export interface ListGroupProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'ol'` when `numbered` is true, else `'ul'`). */
  as?: ListGroupElementTag;
  /** List items, `ListGroup.Header`, `ListGroup.Divider`, or nested `ListGroup` elements. */
  children?: Snippet;
  /** Additional CSS classes merged after `.list-group` classes. */
  class?: ClassValue;
  /** Displays CSS counter numbers before each `ListGroup.Item` (defaults container to `'ol'`). */
  numbered?: boolean;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Padding/font density (`'sm'`, `'md'` default, or `'lg'`). */
  size?: ListGroupSize;
}

interface ListGroupItemCommonProps {
  /** Marks the item as active/current (`aria-current="true"` unless overridden). */
  active?: boolean;
  /** Primary item label content (text, `<Icon>`, `<Badge>`, `<Spacer />`, etc.). */
  children?: Snippet;
  /** Additional CSS classes merged after `.list-group-item` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: ListGroupColor;
  /** Secondary descriptive text or custom snippet rendered neatly below the primary label. */
  description?: string | Snippet;
  /** Disables interaction and applies muted styling. */
  disabled?: boolean;
  /** Optional leading content slot rendered before the label/description stack (e.g., `<Icon>`). */
  leading?: Snippet;
  /** Bindable reference to the rendered element (`<li>`, `<a>`, `<button>`, or custom tag). */
  ref?: HTMLElement | null;
  /** Optional trailing content slot rendered at the inline end (e.g., `<Badge>`, `<Icon>`). */
  trailing?: Snippet;
  /** Visual variant for colored or active items (`'subtle'` default or `'solid'`). */
  variant?: ListGroupVariant;
}

export type ListGroupItemAsAnchorProps = ListGroupItemCommonProps &
  Omit<HTMLAnchorAttributes, keyof ListGroupItemCommonProps | 'href'> & {
    /** HTML element tag to render (defaults to `'a'` when `href` is set). */
    as?: 'a';
    /** Renders a polymorphic `<a>` item (wrapped in `<li>` automatically inside `<ul>`/`<ol>`). */
    href: string;
  };

export type ListGroupItemAsButtonProps = ListGroupItemCommonProps &
  Omit<HTMLButtonAttributes, keyof ListGroupItemCommonProps> & {
    /** HTML element tag to render (defaults to `'button'` when `onclick` is set). */
    as?: 'button';
    /** Omit `href` to render a `<button type="button">` item. */
    href?: undefined;
  };

export type ListGroupItemAsElementProps = ListGroupItemCommonProps &
  Omit<HTMLAttributes<HTMLElement>, keyof ListGroupItemCommonProps> & {
    /** Custom HTML element tag override (defaults to `'li'` inside `<ul>`/`<ol>`, else `'div'`). */
    as?: Exclude<ListGroupElementTag, 'a' | 'button'>;
    /** Omit `href` when rendering a non-anchor item. */
    href?: undefined;
  };

export type ListGroupItemProps =
  ListGroupItemAsAnchorProps | ListGroupItemAsButtonProps | ListGroupItemAsElementProps;

export interface ListGroupHeaderProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class'
> {
  /** HTML element tag override (defaults to `'li'` inside `<ul>`/`<ol>`, else `'div'`). */
  as?: ListGroupElementTag;
  /** Header text or custom markup. */
  children?: Snippet;
  /** Additional CSS classes merged after `.list-group-header`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}

export interface ListGroupDividerProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class'
> {
  /** HTML element tag override (defaults to `'li'` inside `<ul>`/`<ol>`, else `'div'`). */
  as?: ListGroupElementTag;
  /** Additional CSS classes merged after `.list-group-divider`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}
