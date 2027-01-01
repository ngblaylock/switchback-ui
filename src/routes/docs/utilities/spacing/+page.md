---
title: Spacing & Effects Utilities
group: Utilities
status: In Progress
---

# Spacing & Effects Utilities

## Margin & padding

Logical spacing (`0`–`8` = `0`, `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px` via `--s-spacer-0`–`--s-spacer-8`). All have responsive variants (`md:mt-4`).

- Padding: `p-*`, `px-*`, `py-*`, `pt-*`, `pb-*`, `ps-*`, `pe-*`.
- Margin: `m-*`, `mx-*`, `my-*`, `mt-*`, `mb-*`, `ms-*`, `me-*`.
- Negative margins: `m-n1`–`m-n8`, `mx-n*`, `my-n*`, `mt-n*`, `mb-n*`, `ms-n*`, `me-n*`.
- Auto margins: `m-auto`, `mx-auto`, `my-auto`, `mt-auto`, `mb-auto`, `ms-auto`, `me-auto`.

## Gap

Unified responsive gaps (`0`–`8` across `xs`–`xxl`): `gap-*`, `gap-x-*`, `gap-y-*`, and `{bp}:gap-*`, `{bp}:gap-x-*`, `{bp}:gap-y-*`. They work identically on `.row`, flex containers, and CSS grids — `.gap-*` and `.gap-x-*` also sync `--s-gap-x` for `.row` column sizing.

## Border radius & elevation

- Border radius: `rounded-0`, `rounded-sm` (`4px`), `rounded-md` (`8px`), `rounded-lg` (`12px`), `rounded-pill`.
- Elevation: `elevation-0` through `elevation-4` (light shadow depth + subtle dark-mode lift).
