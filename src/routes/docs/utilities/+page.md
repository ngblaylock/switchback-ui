---
title: Utilities
group: Foundations
status: In Progress
---

# Utilities

Single-purpose utility classes inside `@layer switchback.utilities` — overriding components cleanly without `!important` while letting unlayered consumer CSS win effortlessly.

## Color & surface utilities

- `bg-*`, `bg-*-subtle`, `fg-*` (theme-adaptive `--s-*-text`), `fg-contrast-*`, `border-*`, and `border-*-subtle` across all semantic roles.
- `bg-surface`, `bg-surface-100`–`bg-surface-900`, `fg-surface`, and `fg-surface-100`–`fg-surface-900` plus `.fg-muted`.

## Spacing, radii & elevation

- Logical spacing (`0`–`8` = `0`, `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px` via `--s-spacer-0`–`--s-spacer-8`): `p-*`, `px-*`, `py-*`, `pt-*`, `pb-*`, `ps-*`, `pe-*`, `m-*`, `mx-*`, `my-*`, `mt-*`, `mb-*`, `ms-*`, `me-*`, and negative margins (`m-n1`–`m-n8`, `mx-n*`, `my-n*`, `mt-n*`, `mb-n*`, `ms-n*`, `me-n*`).
- Unified responsive gaps (`0`–`8` across `xs`–`xxl`): `gap-*`, `gap-x-*`, `gap-y-*`, and responsive `{bp}:gap-*`, `{bp}:gap-x-*`, `{bp}:gap-y-*` (works identically on `.row`, flex containers, and CSS grids — `.gap-*` and `.gap-x-*` also sync `--s-gap-x` for `.row` column sizing).
- Border radius: `rounded-0`, `rounded-sm` (`4px`), `rounded-md` (`8px`), `rounded-lg` (`12px`), `rounded-pill`.
- Elevation: `elevation-0` through `elevation-4` (light shadow depth + subtle dark-mode lift).

## Helpers

- `.visually-hidden` & `.visually-hidden-focusable`
- `.stretched-link`
- `.vr` (vertical rule)
- `.truncate` and `.line-clamp-2`–`.line-clamp-4`
