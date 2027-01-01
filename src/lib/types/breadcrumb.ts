import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';

/** Size tier for `Breadcrumb`. */
export type BreadcrumbSize = 'lg' | 'md' | 'sm';

export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** `Breadcrumb.Item` children. */
  children?: Snippet;
  /** Additional CSS classes merged after `.breadcrumb`. */
  class?: ClassValue;
  /** Accessible `<nav>` landmark name (`aria-label`). */
  label?: string;
  /** Bindable reference to the root `<nav>` element. */
  ref?: HTMLElement | null;
  /** Custom separator text or snippet rendered between items (`aria-hidden="true"`). */
  separator?: Snippet | string;
  /** Typography, spacing, and icon size tier (`'sm'`, `'md'` default, or `'lg'`). */
  size?: BreadcrumbSize;
  /**
   * Opt-in multi-line wrapping. Defaults to `false` (single-line horizontal scroll
   * with edge fade affordance, aligned with NN/g mobile breadcrumb guidance).
   */
  wrap?: boolean;
}

interface BreadcrumbItemCommonProps {
  /** Item label and optional direct-child `<Icon>`. */
  children?: Snippet;
  /** Additional CSS classes merged after `.breadcrumb-item`. */
  class?: ClassValue;
  /** Marks the item as the current page (`aria-current="page"`). */
  current?: boolean;
  /** Disables link interaction (`aria-disabled="true"`, removes `href`). */
  disabled?: boolean;
  /** Bindable reference to the rendered `<li>` element. */
  ref?: HTMLLIElement | null;
}

export type BreadcrumbItemAsAnchorProps = BreadcrumbItemCommonProps &
  Omit<HTMLAnchorAttributes, keyof BreadcrumbItemCommonProps | 'href'> & {
    /** Destination URL; renders an `<a>` element when provided. */
    href: string;
  };

export type BreadcrumbItemAsElementProps = BreadcrumbItemCommonProps &
  Omit<HTMLAttributes<HTMLSpanElement>, keyof BreadcrumbItemCommonProps> & {
    /** Omit `href` to render a non-link `<span>`. */
    href?: undefined;
  };

export type BreadcrumbItemProps = BreadcrumbItemAsAnchorProps | BreadcrumbItemAsElementProps;
