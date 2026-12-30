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

## Inspired by Bootstrap—and where it fell short

Switchback UI started during the Bootstrap 5 → 6 transition and keeps what makes Bootstrap great: a low barrier to entry, a practical balance of utility classes and ready-to-use components, and an approachable Sass/CSS architecture. At the same time, building real Svelte web apps on top of Bootstrap surfaced persistent friction:

- **Svelte integration friction:** Bootstrap's vanilla JavaScript doesn't integrate cleanly with Svelte reactivity out of the box, and wrapping it with separate bridge and extension packages feels bolted on compared to a single cohesive Svelte 5 library.
- **Missing full-app components:** Bootstrap covers marketing layouts and basic controls well, but lacks richer application building blocks like a structured `DataTable`, searchable `Select` / `Combobox`, `TreeView`, and locale-aware temporal and currency inputs.
- **Outdated Sass & slow upstream cadence:** Bootstrap 5.3's legacy Sass held back modern `@use` / `@forward` workflows for years, and depending on an upstream release schedule leaves you waiting on fixes and modern standards.
- **Dark mode & theming ergonomics:** Rather than bolting dark mode on later, Switchback UI makes `[data-theme="..."]`, flipping `surface` scales, and WCAG 2.2 contrast foundational from day one.

## Made by Humans and AI, for Humans and AI

Switchback UI is built in close collaboration with AI—not blindly vibe-coded. Every architecture choice, accessibility rule, and API surface is reviewed by a human maintainer, while the output is engineered to serve both audiences equally well: readable docs and predictable patterns for human developers, alongside strict TypeScript types and a package-level `llms.txt` for AI assistants.

## 100% free & focused scope

Every component is free forever with no paywalled "Pro" tier, while keeping scope focused by excluding domain widgets like Maps and Charts.

- Single unscoped npm package: `switchback-ui`.
- Pre-1.0 releases (`0.0.x` / `0.x`) iterate cleanly toward a stable `1.0.0` API.
- WCAG 2.2 accessibility strictly enforced across light, dark, and custom themes.
- **Compact desktop density, comfortable mobile sizing:** PrimeVue-inspired compact defaults on desktop that scale cleanly for mobile touch targets.
- **Minimal dependencies:** Prefer in-house Svelte/native implementations over heavy runtime deps (such as Floating UI, SortableJS, or TanStack Table), isolating heavy optional peers (`Tiptap` on `switchback-ui/rich-text`) to dedicated subpaths and keeping `Shiki` strictly opt-in with zero-dependency monospace fallback.
