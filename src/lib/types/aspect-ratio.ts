import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** HTML element tag supported by `AspectRatio`. */
export type AspectRatioElementTag = keyof HTMLElementTagNameMap;

/** Built-in `object-fit` behaviors applied to direct media children inside `AspectRatio`. */
export type AspectRatioFit = 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';

/** Built-in aspect ratio presets matching Switchback's `$aspect-ratios` Sass map. */
export type DefaultAspectRatioPreset = '1x1' | '4x3' | '16x9' | '21x9' | 'auto';

/**
 * Aspect ratio preset key (`'auto'`, `'1x1'`, `'4x3'`, `'16x9'`, `'21x9'`, or any custom
 * key configured in `$aspect-ratios`). Automatically narrows when
 * `SwitchbackTypeOverrides['aspectRatio']` is configured.
 */
export type AspectRatioPreset = ResolveSwitchbackType<
  'aspectRatio',
  DefaultAspectRatioPreset | (string & {})
>;

/**
 * Ratio accepted by `AspectRatio`:
 * - Preset key (`'auto'`, `'1x1'`, `'4x3'`, `'16x9'`, `'21x9'`)
 * - Numeric ratio (e.g. `16 / 9`, `1.5`, `1`)
 * - CSS ratio string (e.g. `'16 / 9'`, `'4:3'`, `'3 / 2'`)
 */
export type AspectRatioValue = AspectRatioPreset | number | (string & {});

export interface AspectRatioProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: AspectRatioElementTag;
  /** Media or custom content rendered inside the ratio-locked container. */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.aspect-ratio` classes. */
  class?: ClassValue;
  /**
   * Controls how direct media children (`img`, `picture > img`, `video`, `iframe`, `canvas`, `svg`)
   * fill the frame via `object-fit` (CSS default: `'cover'`).
   */
  fit?: AspectRatioFit;
  /**
   * Controls focal alignment of direct media children via `object-position`
   * (CSS default: `'center'`, e.g. `'top'`, `'50% 25%'`).
   */
  position?: string;
  /**
   * Target aspect ratio (defaults to `'16 / 9'`). Accepts preset keys (`'auto'`, `'1x1'`,
   * `'4x3'`, `'16x9'`, `'21x9'`), numbers (`16 / 9`, `1.5`), or strings (`'16 / 9'`, `'4:3'`).
   */
  ratio?: AspectRatioValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
}
