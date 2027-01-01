---
title: Borders & Opacity Utilities
group: Utilities
status: In Progress
---

# Borders & Opacity Utilities

All border and radius utilities use logical properties (`block-start`, `inline-end`, …) so they follow writing direction. Base classes only by default; set `$utilities: ('borders': 'responsive')` for responsive variants.

## Borders

- Sides: `border`, `border-top`, `border-end`, `border-bottom`, `border-start`, `border-x`, `border-y`.
- Remove: `border-0`, `border-top-0`, `border-end-0`, `border-bottom-0`, `border-start-0`, `border-x-0`, `border-y-0`.
- Width: `border-1`–`border-5` (`1` and `2` use `--s-border-width` and `--s-border-width-thick`; steps come from `$border-widths`).
- Style: `border-solid`, `border-dashed`, `border-dotted`, `border-none`.
- Color: `border-*` and `border-*-subtle` (see [Colors & Surface](/docs/utilities/colors)).

## Radius

- Sizes: `rounded`, `rounded-0`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-pill`, `rounded-circle`.
- Sides: `rounded-top`, `rounded-end`, `rounded-bottom`, `rounded-start`, each with `-0` or a size (`rounded-top-lg`).
- Corners: `rounded-top-start`, `rounded-top-end`, `rounded-bottom-start`, `rounded-bottom-end`, each with `-0` or a size (`rounded-bottom-end-sm`).

## Opacity

While the `opacity` group is enabled (the default), `bg-*`, `fg-*`, and `border-*` color classes use `color-mix()` so the opacity classes can adjust them. Set `'opacity': null` to remove both.

- `opacity-0/25/50/75/100` (from `$opacities`).
- `bg-opacity-*`, `fg-opacity-*`, `border-opacity-*` (for example `bg-brand bg-opacity-25`).

## Backgrounds

Base classes by default (`'background': null` removes them): `bg-transparent`, `bg-inherit`, `bg-cover`, `bg-contain`, `bg-center`, `bg-top`, `bg-bottom`, `bg-repeat`, `bg-no-repeat`.
