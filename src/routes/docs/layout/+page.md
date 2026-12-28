---
title: Layout & Grid
group: Foundations
status: Outline
---

# Layout & Grid

Bootstrap 6-inspired responsive grid, layout primitives (`Container`, `Row`, `Col`, `Stack`), configurable breakpoints, and compact desktop-to-mobile density.

## Grid & stack primitives

- [Container](/docs/components/container) — Responsive max-width wrapper with `maxBreakpoint` capping.
- [Row](/docs/components/row) & [Col](/docs/components/col) — 12-column responsive grid with configurable gutters (`--s-gutter-x`, `--s-gutter-y`).
- [Stack](/docs/components/stack) — Vertical or horizontal flex layout with a built-in default gap (plus `VStack` and `HStack` wrappers).

## Breakpoints & density

- Default breakpoints: `sm` (`576px`), `md` (`768px`), `lg` (`992px`), `xl` (`1200px`), `xxl` (`1400px`) — customizable via `$breakpoints`.
- CSS logical properties throughout for RTL readiness.
- PrimeVue-inspired compact density on desktop scaling cleanly for comfortable mobile touch targets.
