---
title: Rows & Columns
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import { Col, Row } from '#lib';
  import RowsColumnsPlayground from './RowsColumnsPlayground.svelte';
</script>

# Rows & Columns

A Bootstrap 6-inspired 12-column Flexbox grid powered by native CSS `gap` — **zero negative margins** and no column padding hacks. Pair `Row` and `Col` to build responsive multi-column layouts using colon-prefixed breakpoint classes (`.md:col-6`, `.lg:row-cols-3`, `.md:offset-2`, `.md:gap-4`).

```ts
import { Row, Col } from 'switchback-ui';
```

## Interactive Playground

<RowsColumnsPlayground />

## Examples & Code

### Responsive Column Spans

Passing a breakpoint map on `span` without `xs` automatically stacks columns at `100%` on mobile and applies track widths starting at the configured breakpoint.

<div class="demo-stage rounded-md p-3 mb-3">
  <Row gapY={3}>
    <Col span={{ md: 8, lg: 9 }}>
      <div class="demo-cell rounded-sm p-2 text-sm text-center">Main (md:8, lg:9)</div>
    </Col>
    <Col span={{ md: 4, lg: 3 }}>
      <div class="demo-cell rounded-sm p-2 text-sm text-center">Sidebar (md:4, lg:3)</div>
    </Col>
  </Row>
</div>

```svelte
<Row gapY={3}>
  <Col span={{ md: 8, lg: 9 }}>Main content</Col>
  <Col span={{ md: 4, lg: 3 }}>Sidebar</Col>
</Row>
```

### Responsive Row Columns (`cols`)

Use `cols` on `Row` to set equal-width columns per line across breakpoints without repeating spans on each child `Col`.

<div class="demo-stage rounded-md p-3 mb-3">
  <Row cols={{ xs: 1, sm: 2, lg: 4 }} gap={3}>
    {#each ['Alpha', 'Beta', 'Gamma', 'Delta'] as name}
      <Col>
        <div class="demo-cell rounded-sm p-2 text-sm text-center">{name}</div>
      </Col>
    {/each}
  </Row>
</div>

```svelte
<Row cols={{ xs: 1, sm: 2, lg: 4 }} gap={3}>
  <Col>Alpha</Col>
  <Col>Beta</Col>
  <Col>Gamma</Col>
  <Col>Delta</Col>
</Row>
```

### Offsets & Visual Ordering

Use `offset` to shift a column from inline-start (`{ md: 0 }` resets a lower-breakpoint offset) and `order` to change visual flex order responsively.

<div class="demo-stage rounded-md p-3 mb-3">
  <Row gapY={3}>
    <Col span={{ md: 6 }} offset={{ md: 3 }}>
      <div class="demo-cell rounded-sm p-2 text-sm text-center">Centered (md:col-6 md:offset-3)</div>
    </Col>
  </Row>
</div>

```svelte
<Row gapY={3}>
  <Col span={{ md: 6 }} offset={{ md: 3 }}>Centered at md+</Col>
</Row>

<Row gapY={3}>
  <Col span={{ md: 6 }} order={{ xs: 'last', md: 'first' }}>First on desktop, last on mobile</Col>
  <Col span={{ md: 6 }}>Second on desktop</Col>
</Row>
```

### Nested Rows Never Leak Gaps

Each `.row` resets `--s-gap-x` back to `var(--s-grid-gap-x)` so an outer `gap={6}` never distorts nested rows inside child columns.

<div class="demo-stage rounded-md p-3 mb-3">
  <Row gap={6}>
    <Col span={{ md: 6 }}>
      <div class="demo-cell rounded-sm p-3 text-sm">
        <div class="fw-semibold mb-2">Outer Col (gap=6)</div>
        <Row gap={2}>
          <Col span={6}><div class="demo-cell-inner rounded-sm p-2 text-xs text-center">Inner 6</div></Col>
          <Col span={6}><div class="demo-cell-inner rounded-sm p-2 text-xs text-center">Inner 6</div></Col>
        </Row>
      </div>
    </Col>
    <Col span={{ md: 6 }}>
      <div class="demo-cell rounded-sm p-3 text-sm text-center">Outer Col (gap=6)</div>
    </Col>
  </Row>
</div>

```svelte
<Row gap={6}>
  <Col span={{ md: 6 }}>
    <Row gap={2}>
      <Col span={6}>Inner 6</Col>
      <Col span={6}>Inner 6</Col>
    </Row>
  </Col>
  <Col span={{ md: 6 }}>Outer Col</Col>
</Row>
```

## API Reference

### `Row` Props

| Prop       | Type                                       | Default     | Description                                                                                          |
| :--------- | :----------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------- |
| `cols`     | `RowColsValue \| Responsive<RowColsValue>` | `undefined` | Forces equal-width child columns (`1`–`6` or `'auto'`), emitting `.row-cols-*` / `.{bp}:row-cols-*`. |
| `gap`      | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets both `column-gap` and `row-gap` (`0`–`8`), emitting `.gap-*` / `.{bp}:gap-*`.                   |
| `gapX`     | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets horizontal `column-gap` (`0`–`8`), emitting `.gap-x-*` / `.{bp}:gap-x-*`.                       |
| `gapY`     | `GapValue \| Responsive<GapValue>`         | `undefined` | Sets vertical `row-gap` (`0`–`8`), emitting `.gap-y-*` / `.{bp}:gap-y-*`.                            |
| `as`       | `keyof HTMLElementTagNameMap`              | `'div'`     | HTML tag rendered for the row.                                                                       |
| `ref`      | `HTMLElement \| null`                      | `null`      | `$bindable` DOM element reference.                                                                   |
| `class`    | `ClassValue`                               | `undefined` | Additional CSS classes merged after `.row` and modifier classes.                                     |
| `children` | `Snippet`                                  | `undefined` | Row children (typically `<Col>` components).                                                         |
| `...rest`  | `HTMLAttributes<HTMLElement>`              | —           | Forwarded to the root element.                                                                       |

### `Col` Props

| Prop       | Type                                           | Default     | Description                                                                                                       |
| :--------- | :--------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------- |
| `span`     | `ColSpanValue \| Responsive<ColSpanValue>`     | `undefined` | Track width `1`–`12`, `'auto'` (content width), or `'fill'` (`.col` / `.{bp}:col`). Omitting `span` emits `.col`. |
| `offset`   | `ColOffsetValue \| Responsive<ColOffsetValue>` | `undefined` | Shifts inline-start margin by `0`–`11` tracks (`.offset-*` / `.{bp}:offset-*`).                                   |
| `order`    | `ColOrderValue \| Responsive<ColOrderValue>`   | `undefined` | Flex order (`'first'`, `'last'`, or `0`–`5`; `.order-*` / `.{bp}:order-*`).                                       |
| `as`       | `keyof HTMLElementTagNameMap`                  | `'div'`     | HTML tag rendered for the column.                                                                                 |
| `ref`      | `HTMLElement \| null`                          | `null`      | `$bindable` DOM element reference.                                                                                |
| `class`    | `ClassValue`                                   | `undefined` | Additional CSS classes merged after column classes.                                                               |
| `children` | `Snippet`                                      | `undefined` | Column content.                                                                                                   |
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
| `--s-grid-columns` | `12`                         | Total track count (`$grid.columns`).                                                                         |
| `--s-grid-gap-x`   | `var(--s-spacer-4)` (`16px`) | Global default horizontal column gap for `.row`.                                                             |
| `--s-grid-gap-y`   | `0px`                        | Global default vertical row gap between wrapped lines.                                                       |
| `--s-gap-x`        | `var(--s-grid-gap-x)`        | Row-scoped active horizontal gap consumed by child `.col-*`, `.offset-*`, and `.row-cols-*` `calc()` widths. |

<style>
  .demo-stage {
    background-color: var(--s-bg-subtle);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .demo-cell {
    background-color: var(--s-brand-subtle);
    border: var(--s-border-width) var(--s-border-style) var(--s-brand-border);
  }

  .demo-cell-inner {
    background-color: var(--s-info-subtle);
    border: var(--s-border-width) var(--s-border-style) var(--s-info-border);
  }
</style>
