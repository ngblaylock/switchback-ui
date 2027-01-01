---
title: Sizing & Position Utilities
group: Utilities
status: In Progress
---

# Sizing & Position Utilities

All utilities use logical properties (`inline-size`, `block-size`, `inset-*`) so they work in right-to-left and vertical writing modes.

## Sizing

Base classes only by default; set `$utilities: ('sizing': 'responsive')` for responsive variants.

- Width and height: `w-25/50/75/100/auto`, `h-25/50/75/100/auto`, and `size-*` (both at once). Steps come from the `$sizes` Sass map.
- Max: `mw-100`, `mh-100`.
- Viewport: `vw-100`, `vh-100`, `dvh-100`, `min-vw-100`, `min-vh-100`, `min-dvh-100`.

## Aspect ratio & object fit

- `aspect-auto`, `aspect-1x1`, `aspect-4x3`, `aspect-16x9`, `aspect-21x9` (from `$aspect-ratios`). Replaces Bootstrap's `.ratio` wrapper.
- `object-fit-contain/cover/fill/none/scale-down`, `object-position-top/center/bottom`.

## Position (responsive)

- `position-static/relative/absolute/fixed/sticky`.
- `sticky-top`, `sticky-bottom`, `fixed-top`, `fixed-bottom` (use `--s-z-sticky`).
- Inset: `inset-0`, `inset-x-0`, `inset-y-0`, and `top-*`, `bottom-*`, `start-*`, `end-*` with `0`, `50`, `100`.
- `translate-middle`, `translate-middle-x`, `translate-middle-y` (horizontal centering flips under `[dir='rtl']`).

## Overflow

`overflow-{auto,hidden,scroll,visible}`, `overflow-x-*`, `overflow-y-*`.

## Z-index

`z-n1`, `z-0`–`z-3`, and semantic layers from `--s-z-*`: `z-sticky`, `z-header`, `z-dropdown`, `z-drawer`, `z-dialog`, `z-popover`, `z-toast`, `z-tooltip`.
