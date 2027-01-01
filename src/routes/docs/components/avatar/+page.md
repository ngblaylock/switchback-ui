---
title: Avatar & AvatarGroup
group: Media
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundAvatar from './PlaygroundAvatar.svelte';
</script>

# Avatar & AvatarGroup

Display user profiles, initials, or icons inside circular or rounded-square containers, and stack multiple avatars into overlapping clusters with `AvatarGroup`. Supports orthogonal `color` and `variant` styling, five size tiers, and automatic image error fallback.

```ts
import { Avatar, AvatarGroup } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundAvatar />

## Examples & Code

### Labels & Initials

Pass `label` for short initials or monogram text. Add `alt` when the avatar stands alone without a visible name so screen readers announce the user.

<Demo component="DemoAvatarLabels" />

### Variants & Colors

Combine `solid` (default), `subtle`, or `outline` with `surface` (default), `inverse`, or any semantic color (`brand`, `accent`, `success`, `info`, `warning`, `danger`).

<Demo component="DemoAvatarVariants" />

### Sizes & Shapes

Use `size` (`xs`, `sm`, `md` default, `lg`, `xl`) and `shape` (`circle` default or `square`).

<Demo component="DemoAvatarSizesShapes" />

### Images & Fallback

Provide `src` and `alt` to render an image with `object-fit: cover`. If the image fails to load, `Avatar` automatically falls back to `children` or `label`. When no `src`, `children`, or `label` is provided, a theme-aware generic user silhouette renders in pure CSS.

<Demo component="DemoAvatarImages" />

### Composing Icons

Place a direct-child `<Icon>` inside `<Avatar>`. Icon sizing scales automatically with `size` via `--s-icon-size`.

<Demo component="DemoAvatarIcons" />

### Status Badge Overlay

Wrap an `<Avatar>` with `.position-relative` and overlay a `<Badge dot>` for online or notification indicators.

<Demo component="DemoAvatarBadge" />

### AvatarGroup

Wrap multiple `<Avatar>` items in `<AvatarGroup>` to stack them with a clean cutout ring. Pass `size` once on `<AvatarGroup>` to scale all direct children and overlap spacing together. Add a final `<Avatar label="+3" />` for overflow counts.

<Demo component="DemoAvatarGroup" />

## Plain HTML & CSS Usage

You can also use `.avatar` and `.avatar-group` classes directly in plain HTML:

```html
<div
  class="avatar-group"
  role="group"
  aria-label="Project team"
>
  <span class="avatar avatar-brand">AR</span>
  <span class="avatar avatar-accent">MJ</span>
  <span class="avatar avatar-success">CB</span>
  <span class="avatar">+3</span>
</div>
```

## Accessibility (WCAG 2.2)

- **Meaningful vs. decorative images:** Provide `alt="Alex Rivera"` when an avatar stands alone; leave `alt=""` (default) when the user's name already appears next to it to avoid redundant announcements.
- **Non-image labels:** When `src` is omitted (or fails to load) and `alt` is provided, `Avatar` automatically applies `role="img"` and `aria-label={alt}`.
- **Grouping:** `AvatarGroup` defaults to `role="group"`. Add a concise `aria-label` (for example, `aria-label="Project team"`) so screen readers announce the cluster context.
- **Overlay dots:** Hide decorative status dots paired with visible text using `aria-hidden="true"`, or give standalone status indicators an `aria-label` (e.g., `aria-label="Online"`).
- **Contrast:** All `solid`, `subtle`, and `outline` combinations meet WCAG AA (≥ 4.5:1) across `light`, `dark`, and custom `[data-theme]` scopes.

## API Reference

### `Avatar` Props

| Prop           | Type                                   | Default     | Description                                                                                                        |
| :------------- | :------------------------------------- | :---------- | :----------------------------------------------------------------------------------------------------------------- |
| `alt`          | `string`                               | `''`        | Image `alt` text, or `aria-label` (with `role="img"`) when rendering a non-image avatar.                           |
| `as`           | `keyof HTMLElementTagNameMap`          | `'span'`    | HTML element tag override.                                                                                         |
| `children`     | `Snippet`                              | `undefined` | Custom contents inside the avatar (such as an `<Icon>` or initials). Takes precedence over `label` on fallback.    |
| `class`        | `ClassValue`                           | `undefined` | Extra CSS classes merged after `.avatar` classes.                                                                  |
| `color`        | `AvatarColor`                          | `'surface'` | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or custom `$colors`). |
| `label`        | `string`                               | `undefined` | Short text or initials shown when `src` is omitted or fails to load.                                               |
| `loading`      | `'eager' \| 'lazy'`                    | `'eager'`   | Native image loading attribute forwarded to `<img>`.                                                               |
| `onimageerror` | `(event: Event) => void`               | `undefined` | Callback fired if `src` fails to load before falling back.                                                         |
| `ref`          | `HTMLElement \| null`                  | `null`      | `$bindable` DOM element reference.                                                                                 |
| `shape`        | `'circle' \| 'square'`                 | `'circle'`  | Container corner shape.                                                                                            |
| `size`         | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'`      | Avatar size tier.                                                                                                  |
| `src`          | `string`                               | `undefined` | Image URL rendered inside the avatar.                                                                              |
| `variant`      | `'solid' \| 'subtle' \| 'outline'`     | `'solid'`   | Visual treatment (`solid`, `subtle`, or `outline`).                                                                |
| `...rest`      | `HTMLAttributes<HTMLElement>`          | —           | Forwarded to the root element.                                                                                     |

### `AvatarGroup` Props

| Prop       | Type                                   | Default     | Description                                                               |
| :--------- | :------------------------------------- | :---------- | :------------------------------------------------------------------------ |
| `as`       | `keyof HTMLElementTagNameMap`          | `'div'`     | HTML element tag override.                                                |
| `children` | `Snippet`                              | `undefined` | `<Avatar>` items (and optional overflow `<Avatar label="+3" />`).         |
| `class`    | `ClassValue`                           | `undefined` | Extra CSS classes merged after `.avatar-group`.                           |
| `ref`      | `HTMLElement \| null`                  | `null`      | `$bindable` DOM element reference.                                        |
| `role`     | `string`                               | `'group'`   | ARIA role for the avatar cluster.                                         |
| `size`     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` | Shared size applied to direct child `<Avatar>` items and overlap spacing. |
| `...rest`  | `HTMLAttributes<HTMLElement>`          | —           | Forwarded to the root element.                                            |

### CSS Classes

| Class                  | Layer                   | Effect                                                            |
| :--------------------- | :---------------------- | :---------------------------------------------------------------- |
| `.avatar`              | `switchback.components` | Base solid surface circular avatar (`md`).                        |
| `.avatar-group`        | `switchback.components` | Overlapping horizontal avatar cluster with cutout ring.           |
| `.avatar-group-<size>` | `switchback.components` | Scales direct child avatars and overlap (`xs`, `sm`, `lg`, `xl`). |
| `.avatar-image`        | `switchback.components` | Full-bleed `object-fit: cover` image inside `.avatar`.            |
| `.avatar-inverse`      | `switchback.components` | High-contrast inverse polarity role.                              |
| `.avatar-label`        | `switchback.components` | Centered initials/text wrapper inside `.avatar`.                  |
| `.avatar-outline`      | `switchback.components` | Transparent background with colored border and text.              |
| `.avatar-placeholder`  | `switchback.components` | Renders the generic CSS user silhouette (also matches `:empty`).  |
| `.avatar-square`       | `switchback.components` | Applies rounded-square corner radius.                             |
| `.avatar-subtle`       | `switchback.components` | Soft tinted fill with matching border and adapted text.           |
| `.avatar-surface`      | `switchback.components` | Explicit default surface role.                                    |
| `.avatar-<role>`       | `switchback.components` | Applies a semantic color role.                                    |
| `.avatar-<size>`       | `switchback.components` | Applies size tier (`xs`, `sm`, `md`, `lg`, `xl`).                 |

### CSS Custom Properties

| Token                         | Default                                         | Purpose                                                |
| :---------------------------- | :---------------------------------------------- | :----------------------------------------------------- |
| `--s-avatar-bg`               | role / `var(--s-surface-200)`                   | Override avatar background color.                      |
| `--s-avatar-border-color`     | role / `var(--s-border-color)`                  | Override avatar border color.                          |
| `--s-avatar-border-width`     | `var(--s-border-width)` (`1px`)                 | Avatar border thickness.                               |
| `--s-avatar-color`            | role / `var(--s-text)`                          | Override avatar foreground color.                      |
| `--s-avatar-font-size`        | size-dependent (`var(--s-avatar-font-size-md)`) | Active font size for initials/label.                   |
| `--s-avatar-font-weight`      | `var(--s-font-weight-semibold)`                 | Avatar label font weight.                              |
| `--s-avatar-group-overlap`    | size-dependent (`-0.75rem` at `md`)             | Negative inline-start margin between stacked avatars.  |
| `--s-avatar-group-ring-color` | `var(--s-surface)`                              | Cutout ring color around avatars inside `AvatarGroup`. |
| `--s-avatar-group-ring-width` | `2px`                                           | Cutout ring thickness inside `AvatarGroup`.            |
| `--s-avatar-icon-size`        | size-dependent (`var(--s-avatar-icon-size-md)`) | Active size wired to `--s-icon-size`.                  |
| `--s-avatar-radius`           | shape-dependent (`50%` or `var(--s-radius-md)`) | Active container corner radius.                        |
| `--s-avatar-size`             | size-dependent (`2.5rem` at `md`)               | Active inline and block size of the avatar container.  |
