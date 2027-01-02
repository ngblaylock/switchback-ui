---
title: Chips
group: Data Display
status: Ready
---

<script lang="ts">
  import { Alert } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundChip from './PlaygroundChip.svelte';
</script>

# Chips

An interactive, selectable, or dismissible tag pill. Choose between `solid` (default), `subtle`, and `outline` variants across `surface`, `inverse`, and semantic color roles.

```ts
import { Chip } from 'switchback-ui';
```

<Alert color="info" title="Chip vs. Badge" class="mb-4">
  Use <strong><code>Chip</code></strong> for interactive or removable tags (filters, multi-select
  values, quick links, user-managed labels). Use
  <strong><a href="/docs/components/badge"><code>Badge</code></a></strong> for passive, read-only
  metadata (counts, statuses, version markers).
</Alert>

## Interactive Playground

<PlaygroundChip />

## Examples & Code

### Variants & Colors

Combine `solid` (default), `subtle`, or `outline` with `surface` (default), `inverse`, or any semantic color (`brand`, `accent`, `success`, `info`, `warning`, `danger`).

<Demo component="DemoChipVariants" />

### Sizes

Use `size` (`sm`, `md` default, or `lg`) to adjust height, padding, icon size, and dismiss button diameter.

<Demo component="DemoChipSizes" />

### Interactive & Filter Chips

Pass `bind:selected` for toggle/filter chips (automatically rendered as `<button type="button" aria-pressed="...">`), `onclick` for action chips, or `href` for link chips.

<Demo component="DemoChipInteractive" />

### Dismissible Chips

Pass an `ondismiss` callback and a descriptive `dismissLabel` (e.g., `"Remove TypeScript"`) to render a trailing dismiss button. When combined with `onclick`, `bind:selected`, or `href`, `Chip` renders sibling action and dismiss buttons instead of nesting interactive elements.

<Demo component="DemoChipDismissible" />

### Composing Icons & Avatars

Compose direct-child `<Icon>` or `<Avatar>` elements inside `<Chip>`. Icon size scales automatically with the chip's `size` tier via `--s-icon-size`.

<Demo component="DemoChipIcons" />

## Plain HTML & CSS Usage

You can also use `.chip` classes directly in plain HTML:

```html
<button
  type="button"
  class="chip chip-brand chip-subtle"
  aria-pressed="true"
>
  Active filter
</button>

<span class="chip chip-info chip-outline chip-dismissible">
  TypeScript
  <button
    type="button"
    class="chip-close"
    aria-label="Remove TypeScript"
  >
    ×
  </button>
</span>
```

## Accessibility (WCAG 2.2)

- **Native semantics per mode:** Static tags render `<span>`, clickable/toggle chips render `<button type="button">`, and link chips render `<a>`. Toggle chips bind `aria-pressed` automatically.
- **No nested interactive elements:** When `ondismiss` is combined with `onclick`, `bind:selected`, or `href`, `Chip` renders an outer `<span>` containing sibling `.chip-action` and `.chip-close` controls so keyboard focus and screen readers address each control independently.
- **Descriptive dismiss labels:** Always provide a specific `dismissLabel` (e.g., `dismissLabel="Remove Design"`) so screen-reader users know which tag will be removed.
- **Disabled links:** Disabled `href` chips remove `href`, set `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and block click navigation.
- **Don’t rely on color alone:** Pair selected filter states with an icon (e.g., `<Icon name="check" />`) or distinct visual style in addition to `aria-pressed="true"`.
- **Contrast & focus:** All `solid`, `subtle`, `outline`, and selected states maintain WCAG AA (≥ 4.5:1) contrast across `light`, `dark`, and custom `[data-theme]` scopes with native CSS `outline` focus indicators on `:focus-visible`.

## API Reference

### Props

| Prop           | Type                               | Default     | Description                                                                                                           |
| :------------- | :--------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------- |
| `as`           | `keyof HTMLElementTagNameMap`      | `'span'`    | HTML element tag override when not auto-promoted to `<button>` or `<a>`.                                              |
| `children`     | `Snippet`                          | `undefined` | Chip contents (text or composed `<Icon>` / `<Avatar>` elements).                                                      |
| `class`        | `ClassValue`                       | `undefined` | Extra CSS classes merged after Switchback's `.chip` classes.                                                          |
| `color`        | `ChipColor`                        | `'surface'` | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or custom `$colors`).    |
| `disabled`     | `boolean`                          | `false`     | Disables interaction and dismissal, reducing opacity.                                                                 |
| `dismissLabel` | `string`                           | `'Remove'`  | Accessible `aria-label` for the trailing dismiss button.                                                              |
| `href`         | `string`                           | `undefined` | Renders the chip as a link (`<a>`). Uses an inner `.chip-action` link when combined with `ondismiss`.                 |
| `onclick`      | `(event: MouseEvent) => void`      | `undefined` | Click handler. Auto-promotes non-dismissible chips to `<button type="button">`.                                       |
| `ondismiss`    | `(event: MouseEvent) => void`      | `undefined` | Callback fired when the trailing dismiss button is clicked. Providing this prop automatically shows the close button. |
| `ref`          | `HTMLElement \| null`              | `null`      | `$bindable` reference to the rendered root element.                                                                   |
| `selected`     | `boolean`                          | `undefined` | `$bindable` toggle/filter state. When boolean, sets `aria-pressed` and toggles on click.                              |
| `size`         | `'sm' \| 'md' \| 'lg'`             | `'md'`      | Compact interactive size tier.                                                                                        |
| `variant`      | `'solid' \| 'subtle' \| 'outline'` | `'solid'`   | Visual treatment (`solid`, `subtle`, or `outline`).                                                                   |
| `...rest`      | `HTMLAttributes<HTMLElement>`      | —           | Forwarded to the root element.                                                                                        |

### CSS Classes

| Class               | Layer                   | Effect                                                                        |
| :------------------ | :---------------------- | :---------------------------------------------------------------------------- |
| `.chip`             | `switchback.components` | Base solid surface pill chip (`md`).                                          |
| `.chip-action`      | `switchback.components` | Inner action button/link used when a chip is both interactive & removable.    |
| `.chip-close`       | `switchback.components` | Trailing dismiss button.                                                      |
| `.chip-dismissible` | `switchback.components` | Adjusts inline-end padding for a trailing dismiss button.                     |
| `.chip-has-action`  | `switchback.components` | Removes outer padding when `.chip-action` provides the interactive hit box.   |
| `.chip-inverse`     | `switchback.components` | High-contrast inverse polarity role.                                          |
| `.chip-lg`          | `switchback.components` | Larger interactive chip size.                                                 |
| `.chip-outline`     | `switchback.components` | Transparent background with colored border and text.                          |
| `.chip-selected`    | `switchback.components` | Active/selected visual treatment (also triggered by `[aria-pressed="true"]`). |
| `.chip-sm`          | `switchback.components` | Smaller interactive chip size.                                                |
| `.chip-subtle`      | `switchback.components` | Soft tinted fill with matching border and adapted text.                       |
| `.chip-surface`     | `switchback.components` | Explicit default surface role.                                                |
| `.chip-<role>`      | `switchback.components` | Applies a semantic color role.                                                |

### CSS Custom Properties

| Token                         | Default                                  | Purpose                                          |
| :---------------------------- | :--------------------------------------- | :----------------------------------------------- |
| `--s-chip-bg`                 | role / `var(--s-surface-200)`            | Override chip background color.                  |
| `--s-chip-border-color`       | role / `var(--s-border-color)`           | Override chip border color.                      |
| `--s-chip-border-width`       | `var(--s-border-width)` (`1px`)          | Chip border thickness.                           |
| `--s-chip-close-size`         | size-dependent (`1.375rem`)              | Diameter of the trailing dismiss button.         |
| `--s-chip-color`              | role / `var(--s-text)`                   | Override chip text color.                        |
| `--s-chip-font-size`          | size-dependent (`var(--s-font-size-sm)`) | Active font size.                                |
| `--s-chip-font-weight`        | `var(--s-font-weight-medium)`            | Chip label font weight.                          |
| `--s-chip-gap`                | size-dependent (`0.375rem`)              | Gap between direct-child icon, label, and close. |
| `--s-chip-height`             | size-dependent (`1.875rem`)              | Minimum block size (height).                     |
| `--s-chip-hover-bg`           | role / `var(--s-surface-300)`            | Hover background color on interactive chips.     |
| `--s-chip-hover-border-color` | role / `var(--s-border-color-strong)`    | Hover border color on interactive chips.         |
| `--s-chip-hover-color`        | role / `var(--s-text)`                   | Hover text color on interactive chips.           |
| `--s-chip-icon-size`          | size-dependent (`var(--s-icon-size-sm)`) | Active size wired to `--s-icon-size`.            |
| `--s-chip-padding-x`          | size-dependent (`var(--s-spacer-3)`)     | Inline start and end padding.                    |
| `--s-chip-padding-y`          | size-dependent (`0.25rem`)               | Block start and end padding.                     |
| `--s-chip-radius`             | `var(--s-radius-pill)`                   | Corner radius (override or use `.rounded-md`).   |
