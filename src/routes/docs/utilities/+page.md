---
title: Utilities
group: Utilities
status: In Progress
---

# Utilities

Single-purpose utility classes inside `@layer switchback.utilities` — overriding components cleanly without `!important` while letting unlayered consumer CSS win effortlessly.

## Groups

- [Borders & Opacity](/docs/utilities/borders): borders, per-side and per-corner radius, opacity, backgrounds.
- [Colors & Surface](/docs/utilities/colors): `bg-*`, `fg-*`, `border-*`, surface scale.
- [Spacing & Effects](/docs/utilities/spacing): margin, padding, gap, border radius, elevation.
- [Interaction & Motion](/docs/utilities/interactions): pointer events, cursor, selection, scroll snap, focus ring, transitions.
- [Layout & Flex](/docs/utilities/layout): display, float, flex, alignment, text alignment, visibility.
- [Sizing & Position](/docs/utilities/sizing-position): width/height, aspect ratio, position, inset, overflow, z-index.
- [Typography](/docs/utilities/typography): italic, line height, decoration, wrapping, vertical align.
- [Grid](/docs/utilities/grid): `grid-cols-*`, `grid-rows-*`, `col-span-*`, `row-span-*`, auto-flow.
- [Helpers](/docs/utilities/helpers): visually hidden, stretched link, truncation, line clamp.

## Responsive variants

Responsive classes use the Bootstrap 6 colon prefix with the same breakpoints as the grid: `sm:`, `md:`, `lg:`, `xl:`, and `xxl:` (for example `md:d-none` or `lg:mx-auto`). Classes without a prefix apply at every width.

## Configuring utility groups

The `$utilities` Sass map sets a mode for each group:

- `'responsive'`: base classes plus `{bp}:` variants (for example `md:d-none`).
- `'base'`: base classes only, no breakpoint variants.
- `null`: removes the group to trim CSS size.

`true` and `false` also work as aliases for `'responsive'` and `'base'`.

| Group          | Default        |
| -------------- | -------------- |
| `alignment`    | `'responsive'` |
| `aspect`       | `'base'`       |
| `background`   | `'base'`       |
| `borders`      | `'base'`       |
| `display`      | `'responsive'` |
| `flex`         | `'responsive'` |
| `float`        | `'responsive'` |
| `grid`         | `'responsive'` |
| `interactions` | `'base'`       |
| `opacity`      | `'base'`       |
| `overflow`     | `'base'`       |
| `position`     | `'responsive'` |
| `sizing`       | `'base'`       |
| `spacing`      | `'responsive'` |
| `text-align`   | `'responsive'` |
| `transition`   | `'base'`       |
| `typography`   | `'base'`       |
| `visibility`   | `'base'`       |
| `z-index`      | `'base'`       |

```scss
@use 'switchback-ui/scss' with (
  $utilities: (
    'float': null,
    'sizing': 'responsive',
    'spacing': 'base'
  )
);
```

The `$sizes`, `$opacities`, `$border-widths`, and `$aspect-ratios` maps customize `w-*`/`h-*` steps, opacity steps, `border-1`–`border-5`, and `aspect-*` ratios.
