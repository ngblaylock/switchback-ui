---
title: Philosophy
group: Getting Started
status: Outline
---

# Philosophy

Why Switchback UI exists, how it draws from Bootstrap, PrimeVue, Tailwind, and Vuetify, and where it fits in the Svelte 5 ecosystem.

## Purpose-built for Svelte 5+

Switchback UI is authored exclusively with Svelte 5 runes, snippets, and TypeScript—no legacy Svelte 4 wrappers and no SvelteKit dependency in library code.

- Uses `$props`, `$state`, `$derived`, `$effect`, `$bindable`, and `Snippet` throughout.
- Works in any Svelte 5 app (Vite, SvelteKit, Astro, etc.).
- Ships a top-level `llms.txt` and typed APIs for agent-friendly discovery.

## Bridging the Svelte ecosystem gap

Most mainstream Svelte 5 libraries either require Tailwind CSS or ship unstyled headless primitives. Switchback UI provides a Sass/CSS-native, batteries-included full-app library.

- Bootstrap-inspired entry point and familiar structure—not a fork.
- PrimeVue-inspired data-aware inputs and full-app components.
- Minimal runtime dependencies; optional heavy peers isolated to dedicated subpaths.

## 100% free & focused scope

Every component is free forever with no paywalled "Pro" tier, while keeping scope focused by excluding domain widgets like Maps and Charts.

- Single unscoped npm package: `switchback-ui`.
- Pre-1.0 releases (`0.0.x` / `0.x`) iterate cleanly toward a stable `1.0.0` API.
- WCAG 2.2 accessibility strictly enforced across light, dark, and custom themes.
