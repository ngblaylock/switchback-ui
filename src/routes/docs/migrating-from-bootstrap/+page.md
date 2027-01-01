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

## Layout & grid changes

- **Responsive breakpoint prefixes (Bootstrap 6 style):** Dash infixes become colon prefixes — `.container-md` → `.md:container`, `.col-md-6` → `.md:col-6`, `.row-cols-lg-3` → `.lg:row-cols-3`, `.offset-md-2` → `.md:offset-2`, `.order-md-first` → `.md:order-first`.
- **Upper breakpoint widths:** `lg` (`1024px`), `xl` (`1280px`), and `xxl` (`1536px`) adopt Bootstrap 6's wider tiers (`960px` / `1200px` / `1440px` containers) while keeping the clean `xxl` default name.
- **Container caps:** Add `.container-cap-<bp>` (or `<Container cap="lg">`) to prevent a container from growing beyond a given breakpoint (replaces `@ngblaylock/bootstrap-extensions`'s `.container-max-<bp>`).
- **Unified `gap` instead of gutters:** `.g-*`, `.gx-*`, and `.gy-*` are unified into `.gap-*`, `.gap-x-*`, and `.gap-y-*` (with responsive `{bp}:*` variants). `.row` uses native CSS `gap` with zero negative margins and updates `--s-gap-x` automatically so column math stays exact.
- **Stacks (`.hstack` & `.vstack`):** `Hstack` and `Vstack` ship with a built-in 2-spacer default gap (`--s-stack-gap: var(--s-spacer-2)` = `8px`) and wrap automatically by default (use `nowrap` or `.stack-nowrap` to keep items on one line). `.vstack` omits Bootstrap's `flex: 1 1 auto` so nested vertical stacks don't unexpectedly stretch.
- **Spacer tokens:** Spacing custom properties are named `--s-spacer-0` through `--s-spacer-8`, matching `$spacers`.

## Component mappings

- `Modal` → `Dialog` (built on native `<dialog>`).
- `Offcanvas` → `Drawer`.
- Input groups → Form adornments (in-input icons, labels, and actions).
- Floating labels → intentionally excluded in favor of permanent external labels (backed by [NN/g's "Placeholders in Form Fields Are Harmful"](https://www.nngroup.com/articles/form-design-placeholders/)).

## Utility class mapping

Most Bootstrap utilities keep the same name. Responsive variants use the colon prefix (`md:d-none`, not `d-md-none`). Everything uses logical properties.

| Bootstrap                               | Switchback UI                                                 |
| --------------------------------------- | ------------------------------------------------------------- |
| `d-md-none`                             | `md:d-none`                                                   |
| `text-primary`, `text-bg-*`             | `fg-brand`, `bg-*` + `fg-contrast-*`                          |
| `shadow-*`                              | `elevation-0`–`elevation-4`                                   |
| `g-*`, `gx-*`, `gy-*`                   | `gap-*`, `gap-x-*`, `gap-y-*`                                 |
| `pe-none`, `pe-auto`                    | `pointer-none`, `pointer-auto` (`pe-*` is padding-inline-end) |
| `text-truncate`                         | `truncate`                                                    |
| `font-monospace`                        | `font-mono`                                                   |
| `.ratio .ratio-16x9`                    | `aspect-16x9`                                                 |
| `top-0`, `start-50`, `translate-middle` | same (logical `inset-*`)                                      |
| `link-*`, `bg-gradient`, `bg-body*`     | not included; use `fg-*`, `bg-surface-*`, or component styles |
| `text-opacity-*`                        | `fg-opacity-*`                                                |
