---
title: Breadcrumbs
group: Navigation & Shells
status: In Progress
---

<script lang="ts">
  import { DevNote } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundBreadcrumb from './PlaygroundBreadcrumb.svelte';
</script>

# Breadcrumbs

<DevNote title="TODO">
  <p>
    Currently defaults to single-line horizontal scrolling with edge fade affordances (aligned with
    NN/g mobile breadcrumb guidance). Once Switchback's <code>Dropdown</code> and
    <code>Popover</code> components land, consider adding optional middle-item collapsing behind an
    interactive <code>…</code> overflow menu.
  </p>
</DevNote>

An accessible hierarchical path trail built with compound subcomponents — `Breadcrumb` and `Breadcrumb.Item`. Uses a `<nav>` landmark wrapping an ordered `<ol>` list, defaults to `/` as the separator, and scrolls horizontally on a single line by default (with opt-in `wrap`).

```ts
import { Breadcrumb } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundBreadcrumb />

## Examples & Code

### Basic Breadcrumb

Link ancestor items with `href` and mark the current page with `current` (which applies `aria-current="page"`).

<Demo component="DemoBreadcrumbBasic" />

### Custom Separator

Override the default `/` separator with any string or a custom Svelte snippet (such as an `<Icon>`). Separators are wrapped in `aria-hidden="true"` so screen readers announce only the path labels.

<Demo component="DemoBreadcrumbSeparator" />

### With Icons

Compose direct-child `<Icon>` components inside `Breadcrumb.Item`. Icons automatically scale to match the breadcrumb `size`.

<Demo component="DemoBreadcrumbIcons" />

### Sizes

Choose from `sm`, `md` (default), or `lg`.

<Demo component="DemoBreadcrumbSizes" />

### Overflow & Wrapping

Following Nielsen Norman Group mobile guidance, `Breadcrumb` stays on a single line by default (`wrap={false}`) and scrolls horizontally with theme-independent edge fade affordances. Set `wrap` to opt into multi-line wrapping.

<Demo component="DemoBreadcrumbOverflow" />

## Accessibility (WCAG 2.2)

- Renders a `<nav aria-label="Breadcrumb">` landmark containing an `<ol>` of `<li>` items. Customize `label` if a page has multiple breadcrumb trails.
- Decorative separators are rendered inside `<span aria-hidden="true">` and hidden on `:first-child` in CSS, so assistive technologies announce only the trail items.
- The active item sets `aria-current="page"`.
- Disabled link items remove `href`, set `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and prevent click activation.
- Focus rings use native CSS `outline` on `:focus-visible`, paired with `scroll-padding-inline` so keyboard-focused items scroll clear of the edge fades.
- Uses CSS `mask-image` for scroll fade affordances so it adapts cleanly across `light`, `dark`, and custom `[data-theme]` scopes.

## API Reference

### `Breadcrumb` Props

| Prop        | Type                          | Default        | Description                                                                           |
| ----------- | ----------------------------- | -------------- | ------------------------------------------------------------------------------------- |
| `children`  | `Snippet`                     | —              | `Breadcrumb.Item` children.                                                           |
| `class`     | `ClassValue`                  | —              | Additional CSS classes merged after `.breadcrumb`.                                    |
| `label`     | `string`                      | `'Breadcrumb'` | Accessible `<nav>` landmark name (`aria-label`).                                      |
| `ref`       | `HTMLElement \| null`         | `null`         | Bindable reference to the root `<nav>` element.                                       |
| `separator` | `Snippet \| string`           | `'/'`          | Custom separator text or snippet rendered between items (`aria-hidden="true"`).       |
| `size`      | `'sm' \| 'md' \| 'lg'`        | `'md'`         | Typography, spacing, and icon size tier.                                              |
| `wrap`      | `boolean`                     | `false`        | Opt-in multi-line wrapping; defaults to single-line horizontal scroll with edge fade. |
| `...rest`   | `HTMLAttributes<HTMLElement>` | —              | Forwarded to `<nav>`.                                                                 |

### `Breadcrumb.Item` Props

| Prop       | Type                                                      | Default | Description                                                         |
| ---------- | --------------------------------------------------------- | ------- | ------------------------------------------------------------------- |
| `children` | `Snippet`                                                 | —       | Item label and optional direct-child `<Icon>`.                      |
| `class`    | `ClassValue`                                              | —       | Additional CSS classes merged after `.breadcrumb-item`.             |
| `current`  | `boolean`                                                 | `false` | Marks the item as the current page (`aria-current="page"`).         |
| `disabled` | `boolean`                                                 | `false` | Disables link interaction (`aria-disabled="true"`, removes `href`). |
| `href`     | `string`                                                  | —       | Destination URL; renders `<a>` when provided.                       |
| `ref`      | `HTMLLIElement \| null`                                   | `null`  | Bindable reference to the `<li>` element.                           |
| `...rest`  | `HTMLAnchorAttributes \| HTMLAttributes<HTMLSpanElement>` | —       | Forwarded to inner `<a>`/`<span>`.                                  |

### CSS Custom Properties

| Token                             | Default                            | Description                                                                 |
| --------------------------------- | ---------------------------------- | --------------------------------------------------------------------------- |
| `--s-breadcrumb-current-color`    | `var(--s-text)`                    | Text color for the current item.                                            |
| `--s-breadcrumb-fade-width`       | `2rem`                             | Width of horizontal scroll edge fade gradients and `scroll-padding-inline`. |
| `--s-breadcrumb-font-size`        | `var(--s-breadcrumb-font-size-md)` | Active font size (set by size modifiers).                                   |
| `--s-breadcrumb-font-size-lg`     | `var(--s-font-size-base)`          | Font size for `size="lg"`.                                                  |
| `--s-breadcrumb-font-size-md`     | `var(--s-font-size-sm)`            | Font size for `size="md"`.                                                  |
| `--s-breadcrumb-font-size-sm`     | `var(--s-font-size-xs)`            | Font size for `size="sm"`.                                                  |
| `--s-breadcrumb-gap`              | `var(--s-breadcrumb-gap-md)`       | Horizontal gap between items and separators.                                |
| `--s-breadcrumb-gap-lg`           | `var(--s-spacer-2)`                | Gap for `size="lg"`.                                                        |
| `--s-breadcrumb-gap-md`           | `var(--s-spacer-2)`                | Gap for `size="md"`.                                                        |
| `--s-breadcrumb-gap-sm`           | `var(--s-spacer-1)`                | Gap for `size="sm"`.                                                        |
| `--s-breadcrumb-icon-size`        | `var(--s-breadcrumb-icon-size-md)` | Icon size inside items and separators.                                      |
| `--s-breadcrumb-icon-size-lg`     | `1.125rem`                         | Icon size for `size="lg"`.                                                  |
| `--s-breadcrumb-icon-size-md`     | `var(--s-icon-size-sm)`            | Icon size for `size="md"`.                                                  |
| `--s-breadcrumb-icon-size-sm`     | `0.875rem`                         | Icon size for `size="sm"`.                                                  |
| `--s-breadcrumb-item-gap`         | `var(--s-spacer-1)`                | Gap between an icon and label inside an item.                               |
| `--s-breadcrumb-link-color`       | `var(--s-text-muted)`              | Default link color for ancestor items.                                      |
| `--s-breadcrumb-link-hover-color` | `var(--s-link)`                    | Hover link color for ancestor items.                                        |
| `--s-breadcrumb-radius`           | `var(--s-radius-sm)`               | Focus-ring border radius for links.                                         |
| `--s-breadcrumb-separator-color`  | `var(--s-text-muted)`              | Color of decorative separators and plain text items.                        |
