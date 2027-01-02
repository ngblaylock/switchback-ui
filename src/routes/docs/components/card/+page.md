---
title: Cards
group: Data Display
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundCard from './PlaygroundCard.svelte';
</script>

# Cards

A flexible surface box for grouping related content and actions. Compose cards with `Card.Header`, `Card.Media`, `Card.Body`, and `Card.Footer` — all from a single `Card` import. Pick `solid` (default) or `subtle` styles, add a `color`, and set `elevation` (`0`–`4`) for depth.

```ts
import { Card } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundCard />

## Examples & Code

### Basic Card

Wrap content in `<Card>` and `<Card.Body>`.

<Demo component="DemoCardBasic" />

### Header, Body & Footer

Add `Card.Header` and `Card.Footer` to split titles, main content, and actions. `Card.Footer` is a horizontal flex row (`hstack`-style) out of the box, so buttons and `<Spacer />` line up without an extra wrapper.

<Demo component="DemoCardSections" />

### Media

Use `Card.Media` for full-bleed images or graphics. Place it above or below `Card.Header`.

<Demo component="DemoCardMedia" />

### Variants & Colors

Pick `solid` (default — filled with the chosen color role) or `subtle` (soft tinted fill), paired with `surface` (default), `inverse`, or any semantic color (`brand`, `accent`, `success`, `info`, `warning`, `danger`).

<Demo component="DemoCardVariants" />

### Elevation

Pass `elevation` (`0`–`4`) to add a shadow tier.

<Demo component="DemoCardElevation" />

### Interactive Cards

For a simple link card, pass `href` on `<Card>`. When a card has a heading, description, or extra buttons, put `.stretched-link` on the primary link — `Card` automatically applies hover feedback to both `href` and `.stretched-link` cards.

<Demo component="DemoCardInteractive" />

## Plain HTML & CSS Usage

You can also use the `.card` classes directly in plain HTML:

```html
<article class="card card-elevation-1">
  <div class="card-header">
    <h3 class="h5">Release notes</h3>
  </div>
  <div class="card-body">
    <p>Switchback UI now includes compound Card components.</p>
  </div>
  <div class="card-footer">Updated today</div>
</article>
```

## Accessibility (WCAG 2.2)

- **Heading order:** `Card` does not force a fixed heading tag. Put the right heading level (`<h2>`, `<h3>`, etc.) inside `Card.Header` or `Card.Body` for your page outline.
- **Whole-card links vs. `.stretched-link`:** Use `href` on `<Card>` only for short, simple link cards. For cards with multiple paragraphs or buttons, use `.stretched-link` on the main heading link so screen readers announce a concise link name instead of the entire card body.
- **Focus & motion:** Link cards show Switchback's native `:focus-visible` outline, and hover transitions collapse to `0ms` under `prefers-reduced-motion: reduce`.
- **Contrast:** All `solid` and `subtle` color combinations meet WCAG AA (≥ 4.5:1) across `light`, `dark`, and nested `[data-theme]` scopes.

## API Reference

### `Card` Props

| Prop        | Type                                      | Default         | Description                                                                                                        |
| :---------- | :---------------------------------------- | :-------------- | :----------------------------------------------------------------------------------------------------------------- |
| `as`        | `keyof HTMLElementTagNameMap`             | `'div'` / `'a'` | HTML tag override (defaults to `'a'` when `href` is set, otherwise `'div'`).                                       |
| `children`  | `Snippet`                                 | `undefined`     | Card sections (`Card.Header`, `Card.Media`, `Card.Body`, `Card.Footer`) or custom content.                         |
| `class`     | `ClassValue`                              | `undefined`     | Extra CSS classes added after `.card` classes.                                                                     |
| `color`     | `CardColor`                               | `'surface'`     | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or custom `$colors`). |
| `elevation` | `0 \| 1 \| 2 \| 3 \| 4`                   | `0`             | Shadow elevation level (`--s-elevation-1` through `--s-elevation-4`).                                              |
| `href`      | `string`                                  | `undefined`     | Renders a polymorphic `<a>` element with hover and focus styling.                                                  |
| `ref`       | `HTMLElement \| null`                     | `null`          | `$bindable` DOM element reference.                                                                                 |
| `variant`   | `'solid' \| 'subtle'`                     | `'solid'`       | Surface treatment (`solid` filled color role or `subtle` tinted fill).                                             |
| `...rest`   | `HTMLAttributes` / `HTMLAnchorAttributes` | —               | Forwarded to the root element.                                                                                     |

### Subcomponent Props (`Card.Header`, `Card.Body`, `Card.Footer`, `Card.Media`)

| Prop       | Type                          | Default     | Description                                       |
| :--------- | :---------------------------- | :---------- | :------------------------------------------------ |
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML tag override (e.g., `'header'`, `'footer'`). |
| `children` | `Snippet`                     | `undefined` | Section contents.                                 |
| `class`    | `ClassValue`                  | `undefined` | Extra CSS classes added after the section class.  |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.                |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the section element.                 |

### CSS Classes

| Class                   | Layer                   | Effect                                                       |
| :---------------------- | :---------------------- | :----------------------------------------------------------- |
| `.card`                 | `switchback.components` | Base solid flex-column card container.                       |
| `.card-body`            | `switchback.components` | Flexible padded main content region.                         |
| `.card-elevation-1`–`4` | `switchback.components` | Applies `--s-elevation-1` through `--s-elevation-4`.         |
| `.card-footer`          | `switchback.components` | Padded horizontal flex-row footer with top divider.          |
| `.card-header`          | `switchback.components` | Padded header region with bottom divider.                    |
| `.card-inverse`         | `switchback.components` | High-contrast inverse polarity role.                         |
| `.card-media`           | `switchback.components` | Full-bleed edge-to-edge media container.                     |
| `.card-subtle`          | `switchback.components` | Switches card fill to subtle tinted surface.                 |
| `.card-surface`         | `switchback.components` | Explicit default surface role.                               |
| `.card-<role>`          | `switchback.components` | Applies a semantic role's subtle fill, border, and text set. |

### CSS Custom Properties

| Token                         | Default                         | Purpose                                                     |
| :---------------------------- | :------------------------------ | :---------------------------------------------------------- |
| `--s-card-bg`                 | role / `var(--s-bg)` fallback   | Override card background color.                             |
| `--s-card-border-color`       | role / `var(--s-border-color)`  | Override card border color.                                 |
| `--s-card-border-width`       | `var(--s-border-width)` (`1px`) | Card and section divider border thickness.                  |
| `--s-card-color`              | role / `var(--s-text)` fallback | Override card text color.                                   |
| `--s-card-footer-gap`         | `var(--s-spacer-2)` (`8px`)     | Gap between items inside `Card.Footer`'s flex row.          |
| `--s-card-footer-padding-y`   | `var(--s-spacer-3)` (`12px`)    | Top and bottom padding for `Card.Footer`.                   |
| `--s-card-header-padding-y`   | `var(--s-spacer-3)` (`12px`)    | Top and bottom padding for `Card.Header`.                   |
| `--s-card-hover-border-color` | `var(--s-border-color-strong)`  | Border color on hover for interactive cards.                |
| `--s-card-hover-shadow`       | `var(--s-elevation-2)`          | Box shadow on hover for interactive cards.                  |
| `--s-card-padding-x`          | `var(--s-spacer-4)` (`16px`)    | Start and end padding for header, body, and footer.         |
| `--s-card-padding-y`          | `var(--s-spacer-4)` (`16px`)    | Top and bottom padding for `Card.Body`.                     |
| `--s-card-radius`             | `var(--s-radius-lg)`            | Corner radius for the card container.                       |
| `--s-card-shadow`             | `none`                          | Base shadow (`elevation` prop sets `--s-elevation-{1..4}`). |
