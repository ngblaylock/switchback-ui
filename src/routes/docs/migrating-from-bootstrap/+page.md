---
title: Migrating from Bootstrap
group: Getting Started
status: Outline
---

# Migrating from Bootstrap

Key naming, styling, and component differences when moving from Bootstrap 5/6 to Switchback UI.

## Semantic & utility changes

- `primary` → `brand` (alongside `accent`, `success`, `info`, `warning`, `danger`).
- `text-bg-*` → `bg-*` paired with `fg-contrast-*` (keeping `text-*` strictly for typography and alignment).
- `shadow-*` → Material-inspired `elevation-0`–`elevation-4` utilities.
- Custom `box-shadow` focus rings → native CSS `outline` on `:focus-visible`.
- Legacy `@import` + flat `_variables.scss` → modern `@use` / `@forward` with one single configuration entry point and CSS `@layer` cascade.

## Component mappings

- `Modal` → `Dialog` (built on native `<dialog>`).
- `Offcanvas` → `Drawer`.
- Input groups → Form adornments (in-input icons, labels, and actions).
- Floating labels → intentionally excluded in favor of permanent external labels (backed by NN/g usability research).
