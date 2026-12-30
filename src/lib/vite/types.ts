import type { Component } from 'svelte';
import type * as SwitchbackMain from '../index.js';

export interface SwitchbackComponentSource {
  from: string;
  name: string;
  typeImport: string;
}

/**
 * List customization configuration supporting `{ extend, replace, exclude }` or a plain
 * array shorthand (equivalent to `{ extend: [...] }`).
 */
export type TypeConfigList<T extends string | number = string> =
  | readonly T[]
  | {
      /** Default values to remove (matching Sass `'key': null`). */
      exclude?: readonly T[];
      /** Extra values added to Switchback's defaults. */
      extend?: readonly T[];
      /** Replace Switchback's defaults completely (optionally combined with `extend`/`exclude`). */
      replace?: readonly T[];
    };

/**
 * Type-safe theme, color, breakpoint, spacer, and grid type customization emitted into
 * `SwitchbackTypeOverrides` inside your generated `.d.ts` file.
 */
export interface SwitchbackTypesOptions {
  /**
   * Allow arbitrary strings (`(string & {})`) alongside configured unions.
   * Defaults to `false` when `types` is configured so typos are caught at compile time.
   * @default false
   */
  allowArbitrary?: boolean;
  /**
   * Custom Sass `$breakpoints` names (excluding base `'xs'`, which is always included in `BreakpointKey`).
   * Defaults to `['sm', 'md', 'lg', 'xl', 'xxl']`.
   */
  breakpoints?: TypeConfigList<string>;
  /**
   * Custom Sass `$colors` semantic role names.
   * Defaults to `['accent', 'brand', 'danger', 'info', 'success', 'warning']`.
   */
  colors?: TypeConfigList<string>;
  /**
   * Custom Sass `$grid.columns` count (e.g. `24`) or `{ extend, replace, exclude }`.
   * Automatically updates both `colSpan` (`1..N`) and `colOffset` (`0..N-1`).
   * Defaults to `12`.
   */
  gridColumns?: number | TypeConfigList<number>;
  /**
   * Opt-in icon name union narrowing for `IconName`.
   * Left open (`IconSlotName | (string & {})`) unless explicitly configured.
   */
  icons?: TypeConfigList<string>;
  /**
   * Custom Sass `$grid.row-columns` count (e.g. `8`) or `{ extend, replace, exclude }`.
   * Defaults to `6`.
   */
  rowCols?: number | TypeConfigList<number>;
  /**
   * Custom Sass `$spacers` keys.
   * Defaults to `[0, 1, 2, 3, 4, 5, 6, 7, 8]`.
   */
  spacers?: TypeConfigList<number | string>;
  /**
   * Custom Sass `$themes` names (for `[data-theme="..."]`).
   * Defaults to `['dark', 'light']`.
   */
  themes?: TypeConfigList<string>;
}

/**
 * Configuration for opt-in `S*` component auto-importing.
 */
export interface SwitchbackAutoImportOptions {
  /**
   * Prefix prepended to Switchback component names in Svelte templates
   * (e.g. `'S'` → `<SButton>`, `<SIconButton>`, `<SHStack>`, `<SDebug>`).
   * @default 'S'
   */
  prefix?: string;
  /**
   * Include `switchback-ui/rich-text` components when available (`<SRichTextEditor>`).
   * Only imported in files that actually reference them.
   * @default true
   */
  richText?: boolean;
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type DistributivePartial<T> = T extends unknown ? Partial<T> : never;

type ExtractComponentDefaultProps<T> =
  T extends Component<infer P, Record<string, any>, string>
    ? DistributivePartial<DistributiveOmit<P, 'children' | 'ref'>>
    : never;

type UnionToIntersection<U> = (U extends unknown ? (arg: U) => void : never) extends (
  arg: infer I
) => void
  ? I
  : never;

type NestedComponentDefaults<T> = [keyof T & string] extends [never]
  ? unknown
  : UnionToIntersection<
      {
        [K in keyof T & string]: [ExtractComponentDefaultProps<T[K]>] extends [never]
          ? T[K] extends Record<string, unknown>
            ? FlattenComponentDefaults<T[K], `${K}.`, 1>
            : unknown
          : unknown;
      }[keyof T & string]
    >;

type FlattenComponentDefaults<T, Prefix extends string = '', Depth extends number = 0> = [
  keyof T & string
] extends [never]
  ? unknown
  : {
      [
        K in keyof T & string as [ExtractComponentDefaultProps<T[K]>] extends [never]
          ? never
          : `${Prefix}${K}`
      ]?: ExtractComponentDefaultProps<T[K]>;
    } & (Depth extends 0 ? NestedComponentDefaults<T> : unknown);

export type TypedSwitchbackComponentDefaults = FlattenComponentDefaults<typeof SwitchbackMain>;

/**
 * Compile-time default props keyed by canonical Switchback UI component name
 * (e.g. `IconButton: { variant: 'ghost', class: 'rounded-pill' }`).
 *
 * Applies to both explicit imports (`<IconButton>`) and auto-imported tags (`<SIconButton>`).
 * Default `class` values are prepended before any per-instance `class` prop and never override it.
 */
export type SwitchbackComponentDefaults = TypedSwitchbackComponentDefaults &
  Record<string, Record<string, unknown> | undefined>;

export interface ResolvedComponentsOptions {
  autoImportPrefix: string | false;
  defaults: Record<string, Record<string, unknown> | undefined>;
  dts: string | false;
  richText: boolean;
  types: SwitchbackTypesOptions | undefined;
}
