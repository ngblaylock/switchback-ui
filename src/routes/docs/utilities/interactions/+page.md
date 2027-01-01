---
title: Interaction & Motion Utilities
group: Utilities
status: In Progress
---

# Interaction & Motion Utilities

Base classes only by default; set `$utilities: ('interactions': 'responsive')` or `('transition': 'responsive')` for responsive variants.

## Interactions

- Pointer events: `pointer-auto`, `pointer-none`. `pointer-none` only blocks mouse and touch input, so it is not a substitute for `disabled`: keyboard users can still reach the element.
- Selection: `user-select-all`, `user-select-auto`, `user-select-none`.
- Cursor: `cursor-default`, `cursor-grab`, `cursor-not-allowed`, `cursor-pointer`, `cursor-text`, `cursor-wait`.
- Form helpers: `appearance-none`, `resize-both`, `resize-none`, `resize-x`, `resize-y`.
- Touch: `touch-manipulation`, `touch-none`, `touch-pan-x`, `touch-pan-y`.
- Scroll snap: `snap-x`, `snap-y`, `snap-none` with `snap-mandatory` or `snap-proximity` (default `mandatory`) on the container, and `snap-start`, `snap-center`, `snap-end`, `snap-stop-always` on children.
- Smooth scrolling: `scroll-smooth` (applies only when the user has not requested reduced motion).
- Focus: `focus-ring` applies the shared `--s-focus-*` outline on `:focus-visible` for custom interactive elements.

## Transitions

Enable by default as base-only (`'transition': null` removes them). Durations and easings read the `$motion` tokens, which collapse to `0ms` under `prefers-reduced-motion`.

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform`, `transition-none`.
- `duration-fast`, `duration-base`, `duration-slow` (put after a `transition-*` class).
- `ease-in`, `ease-out`, `ease-standard`.
