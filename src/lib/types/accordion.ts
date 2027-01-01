import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { IconSource } from './icon.js';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Accordion`. */
export type DefaultAccordionColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type AccordionColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Accordion color role (`'surface'` default, `'inverse'`, core semantic roles, or any
 * custom `$colors` role configured via Sass). Automatically narrows when
 * `SwitchbackTypeOverrides['color']` (or `SwitchbackTypeOverrides['accordionColor']`) is set.
 */
export type AccordionColor = ResolveSwitchbackType<
  'accordionColor',
  [AccordionColorOverride] extends [never]
    ? DefaultAccordionColor | (string & {})
    : 'inverse' | 'surface' | AccordionColorOverride
>;

/** HTML element tag supported by `Accordion` container and panel elements. */
export type AccordionElementTag = keyof HTMLElementTagNameMap;

/** Semantic heading level (`h1`–`h6`) wrapping an `Accordion.Trigger` button. */
export type AccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Visual density tier (`'sm'`, `'md'` default, or `'lg'`). */
export type AccordionSize = 'sm' | 'md' | 'lg';

/** Visual style treatment for triggers (`'subtle'` default or `'solid'`). */
export type AccordionVariant = 'solid' | 'subtle';

export interface AccordionProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render for the root container (defaults to `'div'`). */
  as?: AccordionElementTag;
  /** `Accordion.Item` elements. */
  children?: Snippet;
  /** Additional CSS classes merged after `.accordion`. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: AccordionColor;
  /**
   * Optional icon rendered when an item is expanded. When provided, `icon` does not rotate:
   * pass a different icon to swap between states, or pass the same icon as `icon` to keep it static.
   */
  expandedIcon?: IconSource;
  /**
   * Indicator icon for collapsed items (defaults to `'chevron-down'`).
   * Rotates 180° when expanded unless `expandedIcon` is also provided.
   * Pass `null` to hide the indicator.
   */
  icon?: IconSource | null;
  /** Bindable reference to the rendered root element. */
  ref?: HTMLElement | null;
  /** Keeps only one item open at a time when `true` (defaults to `false`). */
  single?: boolean;
  /** Padding and font density (`'sm'`, `'md'` default, or `'lg'`). */
  size?: AccordionSize;
  /** Visual style treatment for triggers (`'subtle'` default or `'solid'`). */
  variant?: AccordionVariant;
}

export interface AccordionItemProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class'
> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: AccordionElementTag;
  /** `Accordion.Trigger` and `Accordion.Panel` elements. */
  children?: Snippet;
  /** Additional CSS classes merged after `.accordion-item`. */
  class?: ClassValue;
  /** Disables toggling for this item. */
  disabled?: boolean;
  /** Whether the item is currently expanded (`$bindable`). */
  open?: boolean;
  /** Bindable reference to the rendered item element. */
  ref?: HTMLElement | null;
  /** Optional unique identifier for this item (auto-generated if omitted). */
  value?: string;
}

export interface AccordionTriggerProps extends Omit<
  HTMLButtonAttributes,
  'children' | 'class' | 'type'
> {
  /** Trigger label content. */
  children?: Snippet;
  /** Additional CSS classes merged after `.accordion-trigger`. */
  class?: ClassValue;
  /** Disables this trigger (defaults to the parent `Accordion.Item`'s `disabled` state). */
  disabled?: boolean;
  /** Optional per-item expanded icon override (inherits from `Accordion`). */
  expandedIcon?: IconSource;
  /** Optional per-item collapsed icon override (pass `null` to hide; inherits from `Accordion`). */
  icon?: IconSource | null;
  /** Optional leading content rendered before the trigger label (e.g., `<Icon>`). */
  leading?: Snippet;
  /** Heading level wrapping the native `<button>` element (defaults to `3`). */
  level?: AccordionHeadingLevel;
  /** Bindable reference to the rendered `<button>` element. */
  ref?: HTMLButtonElement | null;
  /** Optional trailing content rendered before the expand/collapse indicator (e.g., `<Badge>`). */
  trailing?: Snippet;
}

export interface AccordionPanelProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class'
> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: AccordionElementTag;
  /** Collapsible panel content. */
  children?: Snippet;
  /** Additional CSS classes merged after `.accordion-panel`. */
  class?: ClassValue;
  /** Bindable reference to the rendered panel element. */
  ref?: HTMLElement | null;
}
