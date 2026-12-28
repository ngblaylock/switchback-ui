---
title: Accessibility (WCAG 2.2)
group: Foundations
status: Outline
---

# Accessibility (WCAG 2.2)

Accessibility is a non-negotiable engineering guardrail enforced across tokens, components, keyboard flows, and automated tests.

## Web-platform first semantics

- Native `<dialog>` for `Dialog` and `<input type="checkbox" role="switch">` for `Switch`.
- Native CSS `outline` on `:focus-visible` (no custom `box-shadow` focus rings).
- Required accessible label prop on `IconButton` enforced in TypeScript.

## Contrast, forms & motion

- All 6 core semantic colors meet ≥ 4.5:1 AA contrast against `#ffffff`, with automatic `--s-*-on` calculation.
- Permanent external form labels only (no floating labels), auto-wired via `$props.id()` and `aria-describedby` hints.
- Submit-first validation timing with automatic focus on the first invalid field.
- Motion durations collapse to `0ms` under `prefers-reduced-motion: reduce`.
