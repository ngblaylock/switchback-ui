import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { ResolveSwitchbackType } from './layout.js';

/** Built-in color roles supported by `Avatar`. */
export type DefaultAvatarColor =
  'accent' | 'brand' | 'danger' | 'info' | 'inverse' | 'success' | 'surface' | 'warning';

type AvatarColorOverride = ResolveSwitchbackType<'color', never>;

/**
 * Avatar color role (`'surface'` default, `'inverse'`, core semantic roles, or any custom
 * `$colors` role configured via Sass). Automatically narrows when `SwitchbackTypeOverrides['color']`
 * (or `SwitchbackTypeOverrides['avatarColor']`) is configured.
 */
export type AvatarColor = ResolveSwitchbackType<
  'avatarColor',
  [AvatarColorOverride] extends [never]
    ? DefaultAvatarColor | (string & {})
    : 'inverse' | 'surface' | AvatarColorOverride
>;

/** HTML element tag supported by `Avatar` and `AvatarGroup`. */
export type AvatarElementTag = keyof HTMLElementTagNameMap;

/** Shape of the avatar container (`'circle'` default or `'square'`). */
export type AvatarShape = 'circle' | 'square';

/** Avatar size tier (`'xs'`, `'sm'`, `'md'` default, `'lg'`, or `'xl'`). */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Visual style treatment (`'solid'` default, `'subtle'` tinted fill, or `'outline'`). */
export type AvatarVariant = 'solid' | 'subtle' | 'outline';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /**
   * Accessible label for the avatar image (`alt`) or non-image avatar (`aria-label` with
   * `role="img"` when provided and `aria-label` is not set). Leave empty for decorative images.
   */
  alt?: string;
  /** HTML element tag to render (defaults to `'span'`). */
  as?: AvatarElementTag;
  /** Custom content inside the avatar (such as an `<Icon>` or initials). */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.avatar` classes. */
  class?: ClassValue;
  /** Semantic or surface color role (defaults to `'surface'`). */
  color?: AvatarColor;
  /** Short text or initials rendered when `src` is omitted or fails to load. */
  label?: string;
  /** Native image loading behavior forwarded to `<img>` (defaults to `'eager'`). */
  loading?: 'eager' | 'lazy';
  /** Callback fired if the `src` image fails to load before falling back to `children`/`label`. */
  onimageerror?: (event: Event) => void;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** Corner shape (`'circle'` default or `'square'`). */
  shape?: AvatarShape;
  /** Size tier (`'xs'`, `'sm'`, `'md'` default, `'lg'`, or `'xl'`). */
  size?: AvatarSize;
  /** Image URL rendered inside the avatar. */
  src?: string;
  /** Visual variant (`'solid'` default, `'subtle'`, or `'outline'`). */
  variant?: AvatarVariant;
}

export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'class'> {
  /** HTML element tag to render (defaults to `'div'`). */
  as?: AvatarElementTag;
  /** `<Avatar>` elements (and optional overflow `<Avatar label="+3" />`). */
  children?: Snippet;
  /** Additional CSS classes merged after Switchback's `.avatar-group` classes. */
  class?: ClassValue;
  /** Bindable reference to the rendered DOM element. */
  ref?: HTMLElement | null;
  /** ARIA role (defaults to `'group'`). */
  role?: string;
  /** Shared size applied to direct child `<Avatar>` elements and overlap spacing. */
  size?: AvatarSize;
}
