---
title: Typography Utilities
group: Utilities
status: In Progress
---

# Typography Utilities

Base classes only by default; set `$utilities: ('typography': 'responsive')` for responsive variants. Core classes (`h1`–`h6`, `text-xs/sm/base/lg`, `fw-normal/medium/semibold/bold`, `font-sans`, `font-mono`, `text-uppercase/lowercase/capitalize`, `text-nowrap`, `text-balance`) are always available, and `text-start/center/end/justify` are responsive (see [Layout & Flex](/docs/utilities/layout)).

- Style & weight: `fst-italic`, `fst-normal`, `fw-light`, `fw-lighter`, `fw-bolder`.
- Line height (from `--s-line-height-*`): `lh-1`, `lh-tight`, `lh-heading`, `lh-base`, `lh-relaxed`.
- Letter spacing: `letter-spacing-normal`, `letter-spacing-tight`, `letter-spacing-wide`.
- Decoration: `text-decoration-none`, `text-decoration-underline`, `text-decoration-line-through`, `underline-offset-auto`, `underline-offset-1`–`underline-offset-3` (`0.125em`, `0.25em`, `0.375em`).
- Wrapping: `text-wrap`, `text-pretty`, `text-break` (breaks long strings that would overflow).
- Color reset: `text-reset` (inherits color).
- Numbers: `tabular-nums`.
- Vertical align: `align-baseline`, `align-top`, `align-middle`, `align-bottom`, `align-text-top`, `align-text-bottom`.
