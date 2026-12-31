import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';

/**
 * Augmentable interface for customizing Switchback UI layout & theme types
 * (e.g. via module augmentation or the planned Vite plugin).
 *
 * @example
 * ```ts
 * declare module 'switchback-ui' {
 *   interface SwitchbackTypeOverrides {
 *     breakpoint: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
 *   }
 * }
 * ```
 */
export interface SwitchbackTypeOverrides {}

/** Resolves a consumer type override from `SwitchbackTypeOverrides`, falling back to `Default`. */
export type ResolveSwitchbackType<
  K extends string,
  Default
> = K extends keyof SwitchbackTypeOverrides ? SwitchbackTypeOverrides[K] : Default;

export type DefaultBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/** Named responsive breakpoint (excluding the base `xs` tier). */
export type Breakpoint = ResolveSwitchbackType<'breakpoint', DefaultBreakpoint | (string & {})>;

/** Breakpoint key accepted in responsive maps (`xs` targets the base/default tier). */
export type BreakpointKey = 'xs' | Breakpoint;

/** Responsive value map keyed by breakpoint (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`, ...). */
export type Responsive<T> = Partial<Record<BreakpointKey, T>>;

export type DefaultRowCols = 1 | 2 | 3 | 4 | 5 | 6;
export type RowColsValue = ResolveSwitchbackType<'rowCols', DefaultRowCols> | 'auto';

export type DefaultColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type ColSpanValue = ResolveSwitchbackType<'colSpan', DefaultColSpan> | 'auto' | 'fill';

export type DefaultColOffset = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
export type ColOffsetValue = ResolveSwitchbackType<'colOffset', DefaultColOffset>;

export type ColOrderValue = 0 | 1 | 2 | 3 | 4 | 5 | 'first' | 'last';

export type DefaultSpacer = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type GapValue = ResolveSwitchbackType<'spacer', DefaultSpacer>;

export type LayoutElementTag = keyof HTMLElementTagNameMap;

interface BaseLayoutProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: LayoutElementTag;
  /** Child content snippet. */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback layout classes. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}

export interface ContainerProps extends BaseLayoutProps {
  /**
   * Caps the container's maximum width at the given breakpoint (`.container-cap-<bp>`),
   * preventing it from growing wider on larger viewports.
   */
  cap?: Breakpoint;
  /**
   * Controls container fluidity:
   * - `false` (default): stepped max-width across breakpoints (`.container`)
   * - `true`: 100% wide at all viewports (`.container-fluid`)
   * - `Breakpoint` (e.g. `'md'`): fluid below that breakpoint, then stepped (`.md:container`)
   */
  fluid?: boolean | Breakpoint;
}

export interface RowProps extends BaseLayoutProps {
  /**
   * Forces immediate children into equal-width columns per line (`.row-cols-*` / `.{bp}:row-cols-*`),
   * or `'auto'` for natural content width.
   */
  cols?: RowColsValue | Responsive<RowColsValue>;
  /** Sets both horizontal and vertical row gaps (`.gap-*` / `.{bp}:gap-*`). */
  gap?: GapValue | Responsive<GapValue>;
  /** Sets horizontal column gap (`.gap-x-*` / `.{bp}:gap-x-*`). */
  gapX?: GapValue | Responsive<GapValue>;
  /** Sets vertical row gap between wrapped lines (`.gap-y-*` / `.{bp}:gap-y-*`). */
  gapY?: GapValue | Responsive<GapValue>;
}

export interface ColProps extends BaseLayoutProps {
  /** Offsets the column from inline-start by `0`–`11` tracks (`.offset-*` / `.{bp}:offset-*`). */
  offset?: ColOffsetValue | Responsive<ColOffsetValue>;
  /** Controls visual flex order (`'first'`, `'last'`, or `0`–`5`; `.order-*` / `.{bp}:order-*`). */
  order?: ColOrderValue | Responsive<ColOrderValue>;
  /**
   * Column track span out of 12, `'auto'` (content width), or `'fill'` (equal flexible width).
   * Accepts a single value or responsive breakpoint map (e.g. `{ md: 6, xl: 4 }`).
   * Omit for a default equal-width `.col`.
   */
  span?: ColSpanValue | Responsive<ColSpanValue>;
}

interface BaseStackProps extends BaseLayoutProps {
  /**
   * Sets both horizontal and vertical stack gaps (`0`–`8`, `.gap-*` / `.{bp}:gap-*`).
   * Omit to use `--s-stack-gap` (`var(--s-spacer-2)` by default).
   */
  gap?: GapValue | Responsive<GapValue>;
  /** Sets horizontal column gap (`0`–`8`, `.gap-x-*` / `.{bp}:gap-x-*`). */
  gapX?: GapValue | Responsive<GapValue>;
  /** Sets vertical row gap (`0`–`8`, `.gap-y-*` / `.{bp}:gap-y-*`). */
  gapY?: GapValue | Responsive<GapValue>;
  /** Prevents stack children from wrapping onto additional lines (`.stack-nowrap`). */
  nowrap?: boolean;
}

export interface HstackProps extends BaseStackProps {}
export interface VstackProps extends BaseStackProps {}

/** Built-in color roles supported by `Divider`. */
export type DefaultDividerColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type DividerColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Divider color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['dividerColor']`) is configured.
 */
export type DividerColor = ResolveSwitchbackType<
  'dividerColor',
  [DividerColorOverride] extends [never]
    ? DefaultDividerColor | (string & {})
    : 'inverse' | 'surface' | DividerColorOverride
>;

export type DividerAlign = 'center' | 'end' | 'start';
export type DividerVariant = 'dashed' | 'dotted' | 'solid';

export interface DividerProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'class' | 'color'
> {
  /** Label alignment when `children` is provided (`'center'` default, `'start'`, or `'end'`). */
  align?: DividerAlign;
  /** HTML tag override (defaults to `'hr'` without children, or `'div'` when labeled). */
  as?: LayoutElementTag;
  /** Optional inline label, icon, or badge rendered between divider lines. */
  children?: Snippet;
  /** Additional CSS classes merged after `.divider` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: DividerColor;
  /** Hides purely decorative unlabeled dividers from assistive technology (`aria-hidden="true"`). Ignored when `children` is provided so visible labels remain accessible. */
  decorative?: boolean;
  /** Adds inline margin (or block margin when `vertical`) so the divider stops short of edges. */
  inset?: boolean;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Line border style (`'solid'` default, `'dashed'`, or `'dotted'`). */
  variant?: DividerVariant;
  /** Renders a vertical separator suitable for `<Hstack>`, toolbars, and side-by-side layouts. */
  vertical?: boolean;
}

export interface SpacerProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML tag rendered for the spacer (defaults to `'div'`). */
  as?: LayoutElementTag;
  /** `Spacer` is always empty; pass sibling items around it instead of children. */
  children?: never;
  /** Additional CSS classes merged after `.spacer`. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}
