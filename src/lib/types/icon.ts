import type { Snippet } from 'svelte';
import type { ClassValue, SVGAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/**
 * Iconify-compatible SVG payload rendered directly inside `<Icon>` with zero runtime dependencies.
 */
export interface IconData {
  /** Inner SVG markup (paths, circles, rects, etc. — without an outer `<svg>` wrapper). */
  body: string;
  /** ViewBox width (defaults to `24`). */
  width?: number;
  /** ViewBox height (defaults to `24`). */
  height?: number;
  /** ViewBox x-origin (defaults to `0`). */
  left?: number;
  /** ViewBox y-origin (defaults to `0`). */
  top?: number;
  /** Horizontal flip metadata (used by Iconify icon aliases). */
  hFlip?: boolean;
  /** Vertical flip metadata (used by Iconify icon aliases). */
  vFlip?: boolean;
  /** Clockwise 90-degree rotation steps (`1` = 90deg, `2` = 180deg, `3` = 270deg). */
  rotate?: 0 | 1 | 2 | 3;
}

/**
 * Built-in semantic UI icon slots used across Switchback UI's own components.
 * Each slot ships with a zero-dependency fallback SVG and automatically maps to
 * matching icons when a supported `defaultSet` preset is configured.
 */
export type IconSlotName =
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up'
  | 'bug'
  | 'calendar'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'clock'
  | 'close'
  | 'copy'
  | 'danger'
  | 'external-link'
  | 'eye'
  | 'eye-off'
  | 'info'
  | 'menu'
  | 'minus'
  | 'moon'
  | 'plus'
  | 'search'
  | 'success'
  | 'sun'
  | 'tools'
  | 'upload'
  | 'warning';

/** Popular Iconify prefixes with built-in Switchback semantic slot mappings. */
export type IconPresetName =
  'bi' | 'bx' | 'fa6-solid' | 'heroicons' | 'lucide' | 'mdi' | 'ph' | 'tabler';

/**
 * Icon name accepted by `<Icon>` and icon-bearing components (`"home"`, `"mdi:home"`,
 * or a built-in `IconSlotName`). Can be narrowed via `SwitchbackTypeOverrides['icon']`.
 */
export type IconName = ResolveSwitchbackType<'icon', IconSlotName | (string & {})>;

/** Named icon scale token. */
export type IconSizeToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Icon size value: named token, pixel number, or any CSS length string (defaults to `'1.25em'`). */
export type IconSize = IconSizeToken | number | (string & {});

/** Axis flip option for `<Icon>`. */
export type IconFlip = 'horizontal' | 'vertical' | 'both';

/** Clockwise rotation angle (in degrees) for `<Icon>`. */
export type IconRotate = 90 | 180 | 270;

/**
 * Universal icon input accepted by icon-bearing Switchback components that support
 * custom snippets (e.g. `Alert`, `TextField`):
 * - `IconName` string (`"home"`, `"mdi:open-in-new"`, or a built-in slot)
 * - `IconData` inline SVG payload
 * - Svelte `Snippet` for arbitrary custom markup
 *
 * Note: `IconButton` accepts `IconName | IconData` only (`children` is disallowed),
 * and `Button` composes `<Icon>` directly via `children`.
 */
export type IconSource = IconName | IconData | Snippet;

/** Runtime icon configuration passed to `configureIcons(...)`. */
export interface IconConfig {
  /**
   * Iconify API base URL used when `runtimeFallback` is enabled.
   * Defaults to `'https://api.iconify.design'`.
   */
  apiUrl?: string;
  /** Default Iconify set prefix for unprefixed icon names (e.g. `'tabler'`, `'lucide'`, `'mdi'`). */
  defaultSet?: string;
  /** Inline icon payloads to register immediately (keyed by `'prefix:name'` or custom name). */
  icons?: Record<string, IconData>;
  /**
   * Opt-in runtime Iconify API fallback for unknown dynamic icon names not bundled at build time
   * (e.g. CMS or user-selected icons). Known/static icons remain preloaded in the bundle.
   * Defaults to `false` (zero runtime API requests in production).
   */
  runtimeFallback?: boolean;
  /**
   * Optional sanitizer applied to runtime-fetched SVG `IconData.body` markup
   * when `runtimeFallback: true` fetches icons from `apiUrl`.
   * Lets apps wire `sanitizeSvg` from `switchback-ui/extensions/safe-html` (or
   * another SVG sanitizer) without adding a sanitizer dependency to core Switchback UI.
   */
  sanitizeSvg?: (body: string) => string;
  /** Per-slot overrides mapping built-in Switchback UI slots to Iconify names or inline `IconData`. */
  slots?: Partial<Record<IconSlotName, string | IconData>>;
  /**
   * Automatically map built-in component slots to the matching preset when `defaultSet` is a
   * supported Iconify set (`tabler`, `lucide`, `mdi`, `ph`, `bi`, `bx`, `heroicons`, `fa6-solid`).
   * Defaults to `true`.
   */
  usePresetSlots?: boolean;
}

export interface IconProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  'class' | 'children' | 'name' | 'rotate'
> {
  /** Additional CSS classes merged after Switchback's `.icon` classes. */
  class?: ClassValue;
  /** Mirrors the icon horizontally, vertically, or along both axes. */
  flip?: IconFlip;
  /**
   * Accessible label for standalone semantic icons.
   * When omitted, the icon is decorative (`aria-hidden="true"`).
   * When provided, sets `role="img"` and `aria-label={label}`.
   */
  label?: string;
  /** Icon name (`"home"`, `"mdi:home"`, built-in slot) or inline `IconData` object. */
  name: IconName | IconData;
  /** Bindable reference to the rendered `<svg>` element. */
  ref?: SVGSVGElement | null;
  /** Rotates the icon clockwise by 90, 180, or 270 degrees. */
  rotate?: IconRotate;
  /** Horizontally mirrors directional icons inside `[dir="rtl"]` contexts. */
  rtlFlip?: boolean;
  /** Icon size: named token (`'xs'`–`'xl'`), pixel number, or CSS length (defaults to `'1.25em'`). */
  size?: IconSize;
  /** Enables continuous rotation animation (paused automatically under `prefers-reduced-motion`). */
  spin?: boolean;
}
