import type { Snippet } from 'svelte';
import type { ClassValue, HTMLTableAttributes } from 'svelte/elements';
import type { Breakpoint, ResolveSwitchbackType } from './layout.js';

/** Internal cell divider style for `Table`. Outer borders come from composing inside `<Card>`. */
export type TableBorders = 'all' | 'none' | 'rows';

/** Vertical placement of a table's `<caption>` element. */
export type TableCaptionSide = 'bottom' | 'top';

/** Built-in color roles supported by `Table` (and `.table-{color}` row/cell helpers). */
export type DefaultTableColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type TableColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Table color role (`'surface'` default, `'inverse'`, core semantic roles, or any
 * custom `$colors` role configured via Sass). Automatically narrows when
 * `SwitchbackTypeOverrides['color']` (or `SwitchbackTypeOverrides['tableColor']`) is set.
 */
export type TableColor = ResolveSwitchbackType<
  'tableColor',
  [TableColorOverride] extends [never]
    ? DefaultTableColor | (string & {})
    : 'inverse' | 'surface' | TableColorOverride
>;

/** Visual density tier (`'sm'`, `'md'` default, or `'lg'`). */
export type TableSize = 'sm' | 'md' | 'lg';

/** Zebra-striping mode for `Table` (`true` / `'rows'` or `'columns'`). */
export type TableStriped = boolean | 'columns';

/** Visual style treatment for the table header (`'subtle'` default or `'solid'`). */
export type TableVariant = 'solid' | 'subtle';

export interface TableProps extends Omit<HTMLTableAttributes, 'children' | 'class'> {
  /** Internal divider style (`'rows'` default, `'all'` full cell grid, or `'none'`). */
  borders?: TableBorders;
  /** Places `<caption>` above (`'top'` default) or below (`'bottom'`) the table. */
  captionSide?: TableCaptionSide;
  /** Native HTML table sections (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<colgroup>`). */
  children?: Snippet;
  /** Additional CSS classes merged onto the `<table>` element. */
  class?: ClassValue;
  /** Semantic or surface color role applied to the header and row accents (defaults to `'surface'`). */
  color?: TableColor;
  /** Uses `table-layout: fixed` for predictable column widths. */
  fixed?: boolean;
  /** Highlights `tbody` rows on pointer hover. */
  hover?: boolean;
  /** Bindable reference to the rendered `<table>` element. */
  ref?: HTMLTableElement | null;
  /**
   * Wraps the table in a keyboard-scrollable horizontal container (`true` by default).
   * Pass `false` to opt out (e.g., for viewport-level sticky headers) or a `Breakpoint`
   * name to scroll only below that width.
   */
  responsive?: boolean | Breakpoint;
  /** Padding and font-size density tier (`'sm'`, `'md'` default, or `'lg'`). */
  size?: TableSize;
  /** Keeps `<thead>` stuck to the top of its scroll container with an opaque background. */
  stickyHeader?: boolean;
  /** Adds alternating zebra stripes to rows (`true`) or columns (`'columns'`). */
  striped?: TableStriped;
  /** Header fill treatment paired orthogonally with `color` (`'subtle'` default or `'solid'`). */
  variant?: TableVariant;
}
