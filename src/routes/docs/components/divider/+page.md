---
title: Dividers
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundDivider from './PlaygroundDivider.svelte';
</script>

# Dividers

A line that splits sections, buttons, cards, or stack items. Use it horizontally (`<hr>`) or vertically (`vertical`). You can add labels or icons, pick a color, choose `solid`, `dashed`, or `dotted` lines, or add `inset` edges.

```ts
import { Divider } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundDivider />

## Examples & Code

### Horizontal Divider

Put `<Divider />` between sections or blocks of content.

<Demo component="DemoDividerBasic" />

### Inside Stacks

Inside `<Vstack>`, top and bottom margins turn off. That way, the stack's `gap` sets even space.

<Demo component="DemoDividerStack" />

### Vertical Dividers

Add `vertical` to split buttons or text inside `<Hstack>`.

<Demo component="DemoDividerVertical" />

### Labeled Dividers

Put text, icons, or badges inside `<Divider>` to show a label on the line. Move it with `align="start"`, `"center"` (default), or `"end"`. This works on both horizontal and vertical dividers.

<Demo component="DemoDividerLabeled" />

### Colors

Use `color` for `surface` (default), `inverse`, or any semantic color (`brand`, `accent`, `success`, `info`, `warning`, `danger`). The color applies to both the line and its label text.

<Demo component="DemoDividerColors" />

### Variants & Inset

Pick `solid` (default), `dashed`, or `dotted` lines. Add `inset` to pull the line in from the edges. Here, the four lines show `solid`, `dashed`, `dotted`, and `inset` from top to bottom.

<Demo component="DemoDividerVariants" />

## Customizing & Layout Tips

- **Thickness & margin:** Set `--s-divider-width` on a `solid` or `dashed` divider (or add utilities like `class="my-6"`).
- **Theme-safe colors:** Setting `--s-divider-color` on a parent updates child default dividers, while `color="..."` overrides it on a single divider. In Sass, use `$dividers` for static sizes and spacing, and target `.divider` or `[data-theme]` for theme-aware colors.
- **Vertical height:** `<Divider vertical />` uses `align-self: stretch` to fill its flex or grid row height, with a `--s-divider-min-height` (`1em`) fallback.
- **Icons in labels:** Direct-child `<Icon>` and text line up cleanly with a built-in gap — no extra `<Hstack>` needed.

## Standalone CSS Utility (`.vr`)

Need a simple vertical line with plain CSS and no Svelte import? Use `.vr`. It shares `--s-divider-width` and `--s-divider-color` tokens with `<Divider vertical />`.

```html
<!-- Decorative (default visual line) -->
<div class="hstack gap-3">
  <span>Item one</span>
  <div
    class="vr"
    aria-hidden="true"
  ></div>
  <span>Item two</span>
</div>

<!-- Semantic separator -->
<div class="hstack gap-3">
  <span>Item one</span>
  <div
    class="vr"
    role="separator"
    aria-orientation="vertical"
  ></div>
  <span>Item two</span>
</div>
```

## Accessibility (WCAG 2.2)

- **Unlabeled dividers:** Render a native `<hr>` by default (including when `vertical` is set, with `aria-orientation="vertical"`). If you pass a custom tag like `as="li"`, `Divider` adds `role="separator"` for you.
- **Labeled dividers:** Render a neutral `<div>` (or your `as` tag, like `h2`) with **no** `role="separator"`. The lines are decorative CSS pseudo-elements, so screen readers read your label text, headings, and interactive children normally. If you pass `as="hr"` with `children`, it switches to `<div>` because `<hr>` cannot hold children.
- **Decorative lines:** Pass `decorative` to hide a purely visual **unlabeled** divider with `aria-hidden="true"`. It is ignored when `children` is present so visible text and focusable items are never hidden.
- **Contrast & Forced Colors:** Default `surface` lines are subtle (under `3:1`). When a strong visual boundary matters, use `color="inverse"`, a semantic role, or `--s-divider-color: var(--s-border-color-strong)`. In Windows High Contrast (`forced-colors: active`), `variant="dotted"` and `.vr` fall back to native `CanvasText` borders so they stay visible.

## API Reference

### Props

| Prop         | Type                              | Default          | Description                                                                                                                             |
| :----------- | :-------------------------------- | :--------------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| `align`      | `'center' \| 'end' \| 'start'`    | `'center'`       | Label alignment when `children` is provided.                                                                                            |
| `as`         | `keyof HTMLElementTagNameMap`     | `'hr'` / `'div'` | HTML tag override. Defaults to `'hr'` unlabeled, or `'div'` labeled (`as="hr"` switches to `'div'` when `children` is present).         |
| `children`   | `Snippet`                         | `undefined`      | Optional label, icon, or badge shown between the lines.                                                                                 |
| `class`      | `ClassValue`                      | `undefined`      | Extra CSS classes added after `.divider` classes.                                                                                       |
| `color`      | `DividerColor`                    | `'surface'`      | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or a custom `$colors` role).               |
| `decorative` | `boolean`                         | `false`          | Hides a purely visual unlabeled divider (`aria-hidden="true"`). Ignored when `children` is present so visible labels remain accessible. |
| `inset`      | `boolean`                         | `false`          | Pulls the line inward from the edges (`margin-inline`, or `margin-block` when `vertical`).                                              |
| `ref`        | `HTMLElement \| null`             | `null`           | `$bindable` DOM element reference.                                                                                                      |
| `variant`    | `'dashed' \| 'dotted' \| 'solid'` | `'solid'`        | Line style (`dotted` draws spaced circular dots via `radial-gradient`).                                                                 |
| `vertical`   | `boolean`                         | `false`          | Makes the divider vertical for `<Hstack>`, toolbars, and side-by-side layouts.                                                          |
| `...rest`    | `HTMLAttributes<HTMLElement>`     | —                | Forwarded to the root element.                                                                                                          |

### CSS Classes

| Class                  | Layer                   | Effect                                                                                  |
| :--------------------- | :---------------------- | :-------------------------------------------------------------------------------------- |
| `.divider`             | `switchback.components` | Base horizontal line using `--s-divider-*` tokens.                                      |
| `.divider-align-end`   | `switchback.components` | Moves a labeled divider's label toward the inline-end (or block-end) edge.              |
| `.divider-align-start` | `switchback.components` | Moves a labeled divider's label toward the inline-start (or block-start) edge.          |
| `.divider-dashed`      | `switchback.components` | Sets `--s-divider-style` to `dashed`.                                                   |
| `.divider-dotted`      | `switchback.components` | Draws spaced circular dots (falls back to native `dotted` border in `forced-colors`).   |
| `.divider-inset`       | `switchback.components` | Adds `--s-divider-inset` margin along the divider axis.                                 |
| `.divider-inverse`     | `switchback.components` | Uses high-contrast `--s-surface-900` for line and label.                                |
| `.divider-label`       | `switchback.components` | Wrapping inline-flex wrapper around label content.                                      |
| `.divider-labeled`     | `switchback.components` | Flex layout that draws lines on both sides of the label.                                |
| `.divider-surface`     | `switchback.components` | Explicit default `--s-border-color` / `--s-text-muted` role.                            |
| `.divider-vertical`    | `switchback.components` | Switches to a vertical inline-start line.                                               |
| `.divider-<role>`      | `switchback.components` | Uses a semantic role's theme-adaptive `--s-<role>-text` color.                          |
| `.vr`                  | `switchback.utilities`  | Standalone vertical rule sharing `--s-divider-width` and `--s-divider-color` fallbacks. |

### CSS Custom Properties

| Token                         | Default                           | Purpose                                                                                            |
| :---------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------------------- |
| `--s-divider-color`           | `var(--s-border-color)` fallback  | Line color (unset on `:root` so nested themes cascade).                                            |
| `--s-divider-dot-size`        | `2px`                             | Dot diameter for `variant="dotted"`.                                                               |
| `--s-divider-dot-spacing`     | `8px`                             | Space between dot centers for `variant="dotted"`.                                                  |
| `--s-divider-gap`             | `var(--s-spacer-3)` (`12px`)      | Gap between the label and lines on labeled dividers.                                               |
| `--s-divider-inset`           | `var(--s-spacer-4)` (`16px`)      | Edge margin applied when `inset` is set.                                                           |
| `--s-divider-label-color`     | `var(--s-text-muted)` fallback    | Label text color (unset on `:root` so nested themes cascade).                                      |
| `--s-divider-label-font-size` | `var(--s-font-size-sm)`           | Font size for divider label text.                                                                  |
| `--s-divider-margin`          | `var(--s-spacer-4)` (`16px`)      | Top and bottom margin for standalone horizontal dividers (`0` inside `Vstack`).                    |
| `--s-divider-min-height`      | `1em`                             | Minimum height for vertical dividers and `.vr`.                                                    |
| `--s-divider-style`           | `var(--s-border-style)` (`solid`) | Line border style for `solid` and `dashed` dividers (use `variant="dotted"` for circular dots).    |
| `--s-divider-width`           | `var(--s-border-width)` (`1px`)   | Line thickness for `solid` and `dashed` dividers (`variant="dotted"` uses `--s-divider-dot-size`). |
