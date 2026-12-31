---
title: Layout & Grid
group: Foundations
status: In Progress
---

# Layout & Grid

Bootstrap 6-inspired responsive layout primitives (`Container`, `Divider`, `Row`, `Col`, `Spacer`, `Hstack`, `Vstack`, plus planned MVP `Grid`), colon-prefix breakpoint classes, upper-bound container caps, and unified `gap` utilities powered by native Flexbox `gap` (zero negative margins).

## Layout & grid components

- [Container](/docs/components/container) — Responsive max-width wrapper supporting `fluid` breakpoints (`.md:container`) and `cap` upper-bound modifiers (`.container-cap-lg`).
- [Divider](/docs/components/divider) — Horizontal (`<hr>`) and vertical separator supporting optional aligned labels, `solid`/`dashed`/`dotted` variants, inset margins, and stack rhythm.
- [Grid](/docs/components/grid) — Planned MVP CSS Grid + container-query layout companion.
- [Rows & Columns](/docs/components/rows-columns) (`Row` & `Col`) — 12-column Flexbox grid using native CSS `gap` (defaulting to `--s-grid-gap-x: var(--s-spacer-4)` and `--s-grid-gap-y: 0px`), responsive `row-cols-*`, `span`, `offset`, and `order`.
- [Spacer](/docs/components/spacer) — Empty flex-fill layout primitive (`flex: 1 1 auto`) for pushing sibling items apart inside stacks, toolbars, and flex containers.
- [Stacks](/docs/components/stack) (`Hstack` & `Vstack`) — Horizontal and vertical flex layout primitives with a built-in 2-spacer default gap (`--s-stack-gap: var(--s-spacer-2)`), automatic wrapping, `nowrap` opt-out, and unified responsive `gap` props.

## Breakpoints & container widths

Switchback UI pairs Bootstrap 6's wider upper viewport tiers with clean letter-first default names (`xs`–`xxl`). Consumers customizing `$breakpoints` in Sass can also use leading-digit names like `2xl` or `3xl` — Sass escapes them automatically in CSS selectors.

| Breakpoint | Min viewport width | Default container width | Responsive prefix |
| :--------- | :----------------- | :---------------------- | :---------------- |
| `xs`       | `0` (default)      | `100%`                  | _(none)_          |
| `sm`       | `576px`            | `540px`                 | `sm:`             |
| `md`       | `768px`            | `720px`                 | `md:`             |
| `lg`       | `1024px`           | `960px`                 | `lg:`             |
| `xl`       | `1280px`           | `1200px`                | `xl:`             |
| `xxl`      | `1536px`           | `1440px`                | `xxl:`            |

## Responsive class conventions

- **Colon-prefix breakpoints (Bootstrap 6 style):** Responsive classes place the breakpoint first — e.g. `.md:container`, `.md:col-6`, `.lg:row-cols-3`, `.xl:offset-2`, `.md:order-first`, `.lg:gap-6`.
- **Container caps:** `.container-cap-sm` through `.container-cap-xxl` cap a container's maximum width without preventing smaller stepped breakpoints below the cap (for example, `.md:container.container-cap-lg` stays fluid below `md`, steps to `720px` at `md`, and caps at `960px` on `lg` and larger screens).
- **Unified `gap` utilities:** Instead of separate `.g-*` / `.gx-*` / `.gy-*` gutter classes, Switchback UI uses `.gap-*`, `.gap-x-*`, and `.gap-y-*` (and responsive `{bp}:*` variants) everywhere. `.gap-*` and `.gap-x-*` automatically update `--s-gap-x` so `.row` column `calc()` widths stay exact.
- **RTL-ready logical properties:** Containers, rows, columns, and offsets use `inline-size`, `max-inline-size`, `padding-inline`, `margin-inline`, and `margin-inline-start` throughout.
