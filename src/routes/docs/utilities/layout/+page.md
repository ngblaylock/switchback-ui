---
title: Layout & Flex Utilities
group: Utilities
status: In Progress
---

# Layout & Flex Utilities

Responsive `{bp}:` variants (for example `md:d-none`) are emitted for `display`, `float`, `flex`, `alignment`, and `text-align`.

- Display: `d-block`, `d-contents`, `d-flex`, `d-flow-root`, `d-grid`, `d-inline`, `d-inline-block`, `d-inline-flex`, `d-inline-grid`, `d-none`, `d-table`, `d-table-cell`, `d-table-row`, plus `d-print-*`.
- Float: `float-start`, `float-end`, `float-none`, and `.clearfix`.
- Flex: `flex-row`, `flex-row-reverse`, `flex-column`, `flex-column-reverse`, `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse`, `flex-fill`, `flex-grow-0/1`, `flex-shrink-0/1`. Item ordering uses the existing `order-*` classes from the grid.
- Alignment: `justify-content-{start,end,center,between,around,evenly}`, `align-items-*`, `align-content-*`, `align-self-*`, `justify-items-*`, `justify-self-*`.
- Text alignment: `text-start`, `text-center`, `text-end`, `text-justify`.
- Visibility: `visible`, `invisible` (hides from assistive tech too; use `visually-hidden` to keep content accessible).
