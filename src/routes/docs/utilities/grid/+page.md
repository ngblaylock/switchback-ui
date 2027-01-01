---
title: Grid Utilities
group: Utilities
status: In Progress
---

# Grid Utilities

CSS Grid utilities for `d-grid` containers. They are separate from the flexbox [`.row` / `.col-*` grid](/docs/layout), so `md:col-6` keeps working on `.row` and spans use `col-span-*`. All have responsive variants (`md:grid-cols-3`) and pair with `gap-*`, `gap-x-*`, and `gap-y-*`.

```html
<div class="d-grid grid-cols-1 md:grid-cols-3 gap-4">
  <div class="md:col-span-2">Main</div>
  <div>Sidebar</div>
</div>
```

## Tracks

- Columns: `grid-cols-1`–`grid-cols-12` (count follows `$grid: ('columns': …)`), `grid-cols-none`, `grid-cols-subgrid`.
- Rows: `grid-rows-1`–`grid-rows-6`, `grid-rows-none`, `grid-rows-subgrid`.

## Spans

- Columns: `col-span-1`–`col-span-12`, `col-span-full`.
- Rows: `row-span-1`–`row-span-6`, `row-span-full`.

## Auto placement

`grid-auto-flow-row`, `grid-auto-flow-column`, `grid-auto-flow-dense`, `grid-auto-flow-row-dense`.

Alignment uses the existing `justify-items-*`, `align-items-*`, `justify-self-*`, and `align-self-*` utilities from [Layout & Flex](/docs/utilities/layout).
