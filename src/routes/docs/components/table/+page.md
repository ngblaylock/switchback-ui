---
title: Tables
group: Data Display
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundTable from './PlaygroundTable.svelte';
</script>

# Tables

A lightweight, responsive-by-default styled HTML table for static and unstructured data. Built on native `<table>` semantics with zero data-grid overhead, it serves as the CSS and accessibility foundation for the upcoming `DataTable` component.

```ts
import { Table } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundTable />

## Examples & Code

### Basic Table

Wrap standard HTML table elements (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`) inside `<Table>`. Horizontal scrolling is enabled by default so tables never break mobile layouts.

<Demo component="DemoTableBasic" />

### Density (`size`)

Switch between `sm`, `md` (default), and `lg` padding and font-size tiers.

<Demo component="DemoTableDensity" />

### Striping, Hover & Numeric Alignment

Enable zebra striping (`striped` or `striped="columns"`), row hover highlights (`hover`), and compose Switchback's `text-end` and `tabular-nums` utilities for aligned numeric columns.

<Demo component="DemoTableStripedHover" />

### Internal Dividers (`borders`)

Use `borders="rows"` (default), `borders="all"`, or `borders="none"`. Outer borders always come from composing inside `<Card>`.

<Demo component="DemoTableBorders" />

### Composed Inside a Card

Like `Accordion`, `Table` is flush by default with no outer border. Drop it straight into a `<Card>` to give it a border, radius, or elevation—the last row's bottom divider is suppressed automatically.

<Demo component="DemoTableCard" />

### Colors & Variants

Apply `color` (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`) with `variant="subtle"` (default) or `variant="solid"` to style the header orthogonally. Individual rows or cells can also use `.table-{color}` classes, and `[data-active]` / `[aria-selected="true"]` highlights selected rows.

<Demo component="DemoTableColors" />

### Consistent Row Heights & Controls

Rows use `block-size` (CSS tables ignore `min-block-size`) paired with a small safety `padding-block` (`--s-table-padding-y`, default `4px`) and `box-sizing: border-box`. Single-line text rows and rows containing controls (`sm`: `40px`, `md`: `48px`, `lg`: `56px`) stay the exact same height—ideal for virtualization—while wrapped multi-line cells still expand with vertical breathing room.

<Demo component="DemoTableRowHeights" />

### Sticky Header & Fixed Layout

Set `stickyHeader` inside a height-constrained container (and optionally `fixed` for `table-layout: fixed`) to pin `<thead>` at the top while scrolling. For viewport-level sticky headers, pass `responsive={false}`.

<Demo component="DemoTableStickyHeader" />

## Accessibility (WCAG 2.2)

- **Native semantics first:** Uses real `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<th scope="col" | "row">`, and `<td>` elements with `caption-side: top` by default so visual order matches reading order.
- **Keyboard-scrollable wrapper:** When `responsive` is active (the default), `<Table>` wraps the element in a `role="region"` container with `tabindex="0"` and a native `:focus-visible` outline so keyboard users can horizontally pan overflowing tables.
- **Print-safe scrolling:** `@media print` sets `overflow: visible` on `.table-responsive` so wide tables are never clipped on printouts.
- **Theme-safe contrast:** Headers, captions, striping, hover states, active rows, and color role variants maintain ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.
- **RTL ready:** Built strictly with CSS logical properties (`inline`/`block`, `start`/`end`).

## API Reference

### Props

| Prop           | Type                                               | Default     | Description                                                                                                     |
| :------------- | :------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------- |
| `borders`      | `'all' \| 'none' \| 'rows'`                        | `'rows'`    | Internal cell divider style (`'rows'` horizontal only, `'all'` full cell grid, `'none'` clean).                 |
| `captionSide`  | `'bottom' \| 'top'`                                | `'top'`     | Vertical placement of `<caption>`.                                                                              |
| `children`     | `Snippet`                                          | `undefined` | Native table sections (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<colgroup>`).                             |
| `class`        | `ClassValue`                                       | `undefined` | Additional CSS classes merged onto `<table>`.                                                                   |
| `color`        | `TableColor`                                       | `'surface'` | Color role (`surface`, `inverse`, semantic roles, or custom `$colors` role).                                    |
| `fixed`        | `boolean`                                          | `false`     | Applies `table-layout: fixed` for predictable column widths.                                                    |
| `hover`        | `boolean`                                          | `false`     | Highlights `tbody` rows on pointer hover.                                                                       |
| `ref`          | `HTMLTableElement \| null`                         | `null`      | `$bindable` reference to the rendered `<table>` element.                                                        |
| `responsive`   | `boolean \| Breakpoint`                            | `true`      | Wraps `<table>` in a horizontal scroll container (`false` to opt out, or a breakpoint name to scroll below it). |
| `size`         | `'lg' \| 'md' \| 'sm'`                             | `'md'`      | Padding and font-size density tier.                                                                             |
| `stickyHeader` | `boolean`                                          | `false`     | Keeps `<thead>` pinned to the top of its scroll container with an opaque background.                            |
| `striped`      | `boolean \| 'columns'`                             | `false`     | Zebra-stripes `tbody` rows (`true`) or alternating columns (`'columns'`).                                       |
| `variant`      | `'solid' \| 'subtle'`                              | `'subtle'`  | Header fill treatment paired orthogonally with `color`.                                                         |
| `...rest`      | `Omit<HTMLTableAttributes, 'children' \| 'class'>` | —           | Forwarded to the `<table>` element.                                                                             |

### CSS Custom Properties

| Property                        | Default / Source                         | Description                                           |
| :------------------------------ | :--------------------------------------- | :---------------------------------------------------- |
| `--s-table-active-bg`           | `color-mix(brand 12%, transparent)`      | Background for `[data-active]` / `[aria-selected]`.   |
| `--s-table-active-color`        | `var(--s-text)`                          | Text color for active/selected rows.                  |
| `--s-table-bg`                  | `transparent`                            | Table background color.                               |
| `--s-table-border-color`        | `var(--s-border-color)`                  | Internal divider color.                               |
| `--s-table-border-width`        | `var(--s-border-width)`                  | Internal divider width.                               |
| `--s-table-caption-color`       | `var(--s-text-muted)`                    | Caption text color.                                   |
| `--s-table-caption-font-size`   | `var(--s-font-size-sm)`                  | Caption font size.                                    |
| `--s-table-caption-padding-y`   | `var(--s-spacer-2)`                      | Caption vertical padding.                             |
| `--s-table-color`               | `var(--s-text)`                          | Default table text color.                             |
| `--s-table-font-size`           | `var(--s-table-font-size-{size})`        | Active cell font size.                                |
| `--s-table-header-bg`           | Role-dependent (`var(--s-bg-subtle)`)    | Header cell background color.                         |
| `--s-table-header-border-color` | `var(--s-border-color-strong)`           | Divider color below `<thead>` and above `<tfoot>`.    |
| `--s-table-header-color`        | Role-dependent (`var(--s-text)`)         | Header cell text color.                               |
| `--s-table-header-font-weight`  | `var(--s-font-weight-semibold)`          | Header cell font weight.                              |
| `--s-table-header-height`       | `var(--s-table-row-height)`              | Optional header row height override.                  |
| `--s-table-hover-bg`            | `color-mix(surface-900 9%, transparent)` | Translucent inset tint on hovered `tbody` rows.       |
| `--s-table-padding-x`           | `var(--s-table-padding-x-{size})`        | Active cell horizontal padding.                       |
| `--s-table-padding-y`           | `var(--s-spacer-1)` (`4px`)              | Safety vertical padding for wrapped multi-line cells. |
| `--s-table-row-height`          | `var(--s-table-row-height-{size})`       | Target cell height (`40px` / `48px` / `56px`).        |
| `--s-table-sticky-header-bg`    | `var(--s-table-header-bg)`               | Opaque background override for sticky `<thead>`.      |
| `--s-table-striped-bg`          | `color-mix(surface-900 4%, transparent)` | Background for zebra-striped rows or columns.         |
