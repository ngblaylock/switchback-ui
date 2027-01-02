---
title: Badges
group: Data Display
status: Ready
---

<script lang="ts">
  import { Alert } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundBadge from './PlaygroundBadge.svelte';
</script>

# Badges

A compact, read-only status, label, or count indicator. Choose between `solid` (default), `subtle`, and `outline` variants across `surface`, `inverse`, and semantic color roles, or render a standalone status dot with `dot`.

```ts
import { Badge } from 'switchback-ui';
```

<Alert color="info" title="Badge vs. Chip" class="mb-4">
  Use <strong><code>Badge</code></strong> for passive, non-interactive metadata (counts, statuses,
  version tags, <code>TODO</code> markers). When users need to click, toggle, navigate, or dismiss a
  pill, reach for <strong><a href="/docs/components/chip"><code>Chip</code></a></strong>.
</Alert>

## Interactive Playground

<PlaygroundBadge />

## Examples & Code

### Variants & Colors

Combine `solid` (default), `subtle`, or `outline` with `surface` (default), `inverse`, or any semantic color (`brand`, `accent`, `success`, `info`, `warning`, `danger`).

<Demo component="DemoBadgeVariants" />

### Sizes & Pill Shape

Use `size` (`sm`, `md` default, `lg`) for compact inline sizing. Add `class="rounded-pill"` when you want fully rounded pill corners.

<Demo component="DemoBadgeSizes" />

### Status Dots

Set `dot` without children to render a compact circular status indicator. When paired with visible text, hide the dot from screen readers with `aria-hidden="true"`.

<Demo component="DemoBadgeDots" />

### Composing Icons

Place a direct-child `<Icon>` inside `<Badge>`. Icon sizing scales automatically with `size` via `--s-icon-size`.

<Demo component="DemoBadgeIcons" />

### Counts & Notifications

Pair count badges with visually hidden context (`.visually-hidden`) so screen readers announce what the number represents.

<Demo component="DemoBadgeCounts" />

## Plain HTML & CSS Usage

You can also use `.badge` classes directly in plain HTML:

```html
<span class="badge badge-warning badge-subtle">TODO</span>
<span class="badge badge-success rounded-pill">Ready</span>
<span
  class="badge badge-dot badge-danger"
  aria-label="Offline"
></span>
```

## Accessibility (WCAG 2.2)

- **Don’t rely on color alone:** Pair status colors with text labels or icons so meaning is clear to color-blind users and screen readers.
- **Give counts context:** Standalone numbers inside buttons or nav links (e.g., `12`) should include `.visually-hidden` text such as `unread messages`.
- **Decorative vs. informative dots:** Use `aria-hidden="true"` when a `dot` badge sits next to a text label; use `aria-label` when it stands alone.
- **Contrast:** All `solid`, `subtle`, and `outline` combinations meet WCAG AA (≥ 4.5:1) across `light`, `dark`, and custom `[data-theme]` scopes.

## API Reference

### Props

| Prop       | Type                               | Default     | Description                                                                                                        |
| :--------- | :--------------------------------- | :---------- | :----------------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`      | `'span'`    | HTML element tag override.                                                                                         |
| `children` | `Snippet`                          | `undefined` | Badge contents (text, count, or `<Icon>`). Omit when using `dot`.                                                  |
| `class`    | `ClassValue`                       | `undefined` | Extra CSS classes added after `.badge` classes (e.g., `'rounded-pill'`).                                           |
| `color`    | `BadgeColor`                       | `'surface'` | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or custom `$colors`). |
| `dot`      | `boolean`                          | `false`     | Renders a compact circular status dot.                                                                             |
| `ref`      | `HTMLElement \| null`              | `null`      | `$bindable` DOM element reference.                                                                                 |
| `size`     | `'sm' \| 'md' \| 'lg'`             | `'md'`      | Compact inline size tier.                                                                                          |
| `variant`  | `'solid' \| 'subtle' \| 'outline'` | `'solid'`   | Visual treatment (`solid`, `subtle`, or `outline`).                                                                |
| `...rest`  | `HTMLAttributes<HTMLElement>`      | —           | Forwarded to the root element.                                                                                     |

### CSS Classes

| Class            | Layer                   | Effect                                                  |
| :--------------- | :---------------------- | :------------------------------------------------------ |
| `.badge`         | `switchback.components` | Base solid surface badge (`md`).                        |
| `.badge-dot`     | `switchback.components` | Renders a circular status dot.                          |
| `.badge-inverse` | `switchback.components` | High-contrast inverse polarity role.                    |
| `.badge-lg`      | `switchback.components` | Larger inline badge size.                               |
| `.badge-outline` | `switchback.components` | Transparent background with colored border and text.    |
| `.badge-sm`      | `switchback.components` | Smaller inline badge size.                              |
| `.badge-subtle`  | `switchback.components` | Soft tinted fill with matching border and adapted text. |
| `.badge-surface` | `switchback.components` | Explicit default surface role.                          |
| `.badge-<role>`  | `switchback.components` | Applies a semantic color role.                          |

### CSS Custom Properties

| Token                    | Default                                       | Purpose                                          |
| :----------------------- | :-------------------------------------------- | :----------------------------------------------- |
| `--s-badge-bg`           | role / `var(--s-surface-200)`                 | Override badge background color.                 |
| `--s-badge-border-color` | role / `var(--s-border-color)`                | Override badge border color.                     |
| `--s-badge-border-width` | `var(--s-border-width)` (`1px`)               | Badge border thickness.                          |
| `--s-badge-color`        | role / `var(--s-text)`                        | Override badge text color.                       |
| `--s-badge-dot-size`     | size-dependent (`var(--s-badge-dot-size-md)`) | Active diameter for `.badge-dot`.                |
| `--s-badge-font-size`    | size-dependent (`var(--s-font-size-xs)`)      | Active font size.                                |
| `--s-badge-font-weight`  | `var(--s-font-weight-semibold)`               | Badge label font weight.                         |
| `--s-badge-gap`          | `var(--s-spacer-1)` (`4px`)                   | Gap between direct-child icon and label.         |
| `--s-badge-icon-size`    | size-dependent (`var(--s-icon-size-xs)`)      | Active size wired to `--s-icon-size`.            |
| `--s-badge-padding-x`    | size-dependent (`var(--s-spacer-2)`)          | Inline start and end padding.                    |
| `--s-badge-padding-y`    | size-dependent (`0.125rem`)                   | Block start and end padding.                     |
| `--s-badge-radius`       | `var(--s-radius-sm)`                          | Corner radius (override or use `.rounded-pill`). |
