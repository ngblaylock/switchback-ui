---
title: Rows & Columns
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundRowsColumns from './PlaygroundRowsColumns.svelte';
</script>

# Rows & Columns

A Bootstrap 6-inspired 12-column Flexbox grid powered by native CSS `gap` — **zero negative margins** and no column padding hacks. Pair `Row` and `Col` to build responsive multi-column layouts using colon-prefixed breakpoint classes (`.md:col-6`, `.lg:row-cols-3`, `.md:offset-2`, `.md:gap-4`).

```ts
import { Row, Col } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundRowsColumns />

## Examples & Code

### Responsive Column Spans

Passing a breakpoint map on `span` without `xs` automatically stacks columns at `100%` on mobile and applies track widths starting at the configured breakpoint.

<Demo component="DemoRowsColumnsSpans" />

### Responsive Row Columns (`cols`)

Use `cols` on `Row` to set equal-width columns per line across breakpoints without repeating spans on each child `Col`.

<Demo component="DemoRowsColumnsRowCols" />

### Offsets & Visual Ordering

Use `offset` to shift a column from inline-start (`{ md: 0 }` resets a lower-breakpoint offset) and `order` to change visual flex order responsively.

<Demo component="DemoRowsColumnsOffsetOrder" />

### Nested Rows Never Leak Gaps

Each `.row` resets `--s-gap-x` back to `var(--s-grid-gap-x)` so an outer `gap={6}` never distorts nested rows inside child columns.

<Demo component="DemoRowsColumnsNested" />

## API Reference

### `Row` Props

| Prop       | Type                                       | Default     | Description                                                                                          |
| :--------- | :----------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`              | `'div'`     | HTML tag rendered for the row.                                                                       |
| `children` | `Snippet`                                  | `undefined` | Row children (typically `<Col>` components).                                                         |
| `class`    | `ClassValue`                               | `undefined` | Additional CSS classes merged after `.row` and modifier classes.                                     |
| `cols`     | `RowColsValue \| Responsive<RowColsValue>` | `undefined` | Forces equal-width child columns (`1`–`6` or `'auto'`), emitting `.row-cols-*` / `.{bp}:row-cols-*`. |
| `gap`      | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets both `column-gap` and `row-gap` (`0`–`8`), emitting `.gap-*` / `.{bp}:gap-*`.                   |
| `gapX`     | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets horizontal `column-gap` (`0`–`8`), emitting `.gap-x-*` / `.{bp}:gap-x-*`.                       |
| `gapY`     | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets vertical `row-gap` (`0`–`8`), emitting `.gap-y-*` / `.{bp}:gap-y-*`.                            |
| `ref`      | `HTMLElement \| null`                      | `null`      | `$bindable` DOM element reference.                                                                   |
| `...rest`  | `HTMLAttributes<HTMLElement>`              | —           | Forwarded to the root element.                                                                       |

### `Col` Props

| Prop       | Type                                           | Default     | Description                                                                                                       |
| :--------- | :--------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`                  | `'div'`     | HTML tag rendered for the column.                                                                                 |
| `children` | `Snippet`                                      | `undefined` | Column content.                                                                                                   |
| `class`    | `ClassValue`                                   | `undefined` | Additional CSS classes merged after column classes.                                                               |
| `offset`   | `ColOffsetValue \| Responsive<ColOffsetValue>` | `undefined` | Shifts inline-start margin by `0`–`11` tracks (`.offset-*` / `.{bp}:offset-*`).                                   |
| `order`    | `ColOrderValue \| Responsive<ColOrderValue>`   | `undefined` | Flex order (`'first'`, `'last'`, or `0`–`5`; `.order-*` / `.{bp}:order-*`).                                       |
| `ref`      | `HTMLElement \| null`                          | `null`      | `$bindable` DOM element reference.                                                                                |
| `span`     | `ColSpanValue \| Responsive<ColSpanValue>`     | `undefined` | Track width `1`–`12`, `'auto'` (content width), or `'fill'` (`.col` / `.{bp}:col`). Omitting `span` emits `.col`. |
| `...rest`  | `HTMLAttributes<HTMLElement>`                  | —           | Forwarded to the root element.                                                                                    |

### Responsive Class Patterns

| Base (`xs`)                                            | Responsive (`{bp}` = `sm`, `md`, `lg`, `xl`, `xxl`) | Meaning                                                                         |
| :----------------------------------------------------- | :-------------------------------------------------- | :------------------------------------------------------------------------------ |
| `.row`                                                 | —                                                   | Flex wrap container using native `column-gap` & `row-gap`                       |
| `.row-cols-auto`, `.row-cols-1` – `.row-cols-6`        | `.{bp}:row-cols-*`                                  | Equal-width child columns per line                                              |
| `.gap-0` – `.gap-8`, `.gap-x-*`, `.gap-y-*`            | `.{bp}:gap*`                                        | Unified horizontal/vertical gaps (syncing `--s-gap-x` for `.row` math)          |
| `.col`                                                 | `.{bp}:col`                                         | Equal-width flexible column (`span="fill"` or bare `<Col>`)                     |
| `.col-auto`                                            | `.{bp}:col-auto`                                    | Shrink-to-content width (`span="auto"`)                                         |
| `.col-1` – `.col-12`                                   | `.{bp}:col-1` – `.{bp}:col-12`                      | Gap-aware 12-track width inside `.row` (percentage fallback outside `.row`)     |
| `.offset-1` – `.offset-11`                             | `.{bp}:offset-0` – `.{bp}:offset-11`                | Gap-aware inline-start offset (`{bp}:offset-0` resets lower-breakpoint offsets) |
| `.order-first`, `.order-last`, `.order-0` – `.order-5` | `.{bp}:order-*`                                     | Responsive flex visual ordering                                                 |

### CSS Custom Properties

| Token              | Default                      | Purpose                                                                                                      |
| :----------------- | :--------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `--s-gap-x`        | `var(--s-grid-gap-x)`        | Row-scoped active horizontal gap consumed by child `.col-*`, `.offset-*`, and `.row-cols-*` `calc()` widths. |
| `--s-grid-columns` | `12`                         | Total track count (`$grid.columns`).                                                                         |
| `--s-grid-gap-x`   | `var(--s-spacer-4)` (`16px`) | Global default horizontal column gap for `.row`.                                                             |
| `--s-grid-gap-y`   | `0px`                        | Global default vertical row gap between wrapped lines.                                                       |
