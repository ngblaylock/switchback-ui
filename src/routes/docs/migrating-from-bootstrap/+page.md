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
