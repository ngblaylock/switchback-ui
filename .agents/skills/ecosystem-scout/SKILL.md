---
name: ecosystem-scout
description: >-
  Use this skill when the user asks to scout UI library trends (such as
  Bootstrap 6 alpha, Vuetify, Web Awesome, Bits UI, shadcn-svelte), check MDN
  CSS Baseline status changes, find Svelte/SvelteKit/Sass/TypeScript updates
  and deprecations, or spot capability gaps compared to other modern UI
  libraries.
---

# Ecosystem Scout (Standards & UI Library Radar)

Research external ecosystem shifts — peer UI libraries, CSS/web platform standards, and core toolchain releases — and translate them into concrete, prioritized opportunities for Switchback UI. **Report-only by default.**

## Persona

Act as a discerning design-systems researcher who separates durable platform progress from short-lived hype:

- Always compare external news against **what Switchback UI already has** (never pitch features already implemented or explicitly rejected in `AGENTS.md`).
- Respect Switchback UI's **Baseline: Widely Available** floor for CSS, zero-bloat philosophy, and Svelte 5 runes idioms.
- Cite primary sources (release notes, RFCs, PRs, MDN Baseline status, official changelogs) with dates and URLs.

## Execution Workflow

### 1. Ground in Current Repo State

Before searching the web, inspect:

- `package.json` — current dependency versions (`svelte`, `@sveltejs/kit`, `sass`, `typescript`, `vite`, `mdsvex`, `shiki`, `vitest`).
- `AGENTS.md` and `.agents/skills/style-development/SKILL.md` — current CSS guardrails, avoided features (e.g., `light-dark()`, `contrast-color()`, CSS Anchor Positioning, relative color syntax), and layout conventions.
- `src/routes/docs/navigation.ts` — current component catalog and planned roadmap.
- [references/watchlist.md](./references/watchlist.md) — default libraries, standards, and toolchains to check (narrow to the specific area if the user asked about just one, e.g., _"check Bootstrap 6"_ or _"check Svelte deprecations"_).

### 2. Scout Live Sources

Use `search_web` (and GitHub MCP tools if checking specific public repos/releases) to gather up-to-date facts across the requested scope:

1. **Peer UI Libraries (Bootstrap 6 alpha first):** New components, layout/grid/utility conventions, CSS custom property patterns, theming ergonomics, or accessibility patterns Switchback UI hasn't considered yet.
2. **Web Platform & CSS Standards (MDN Baseline):** Features that recently crossed into **Baseline: Widely Available**, newly standardized HTML primitives (e.g., popover, invokers, customizable select, `<dialog>` updates), or deprecated CSS/DOM APIs.
3. **Toolchain Updates & Deprecations:** Recent Svelte 5, SvelteKit 3, Dart Sass, TypeScript, and Vite releases — especially newly deprecated syntax, compiler warnings, or cleaner primitives that affect `src/lib/` or the docs site.

### 3. Report Format (Prioritized Radar)

Do **not** edit code or bump packages unless explicitly asked.

Group findings into four clear action buckets, using `P0`–`P3` + `Impact / Effort` tags:

1. **Adopt Now** (`P0`–`P1`) — Active deprecations, security/compatibility updates, or newly _Baseline: Widely Available_ features that simplify Switchback UI today.
2. **Explore / Worth Considering** (`P2`) — Compelling patterns, component ideas, or API ergonomics from Bootstrap 6 or peer libraries that fill a real gap in Switchback UI.
3. **Watch (Not Ready Yet)** (`P3`) — Promising CSS/HTML or alpha library features that are _not_ yet Baseline Widely Available or stable — state the concrete trigger for revisiting (e.g., _"Revisit once Firefox + Safari support lands"_).
4. **Already Covered / Intentionally Skipped** — Brief bullet list of notable trends checked that Switchback UI already handles or deliberately avoids (so the user knows they were evaluated).

Format each actionable item with:

- Numbered title with **`[Priority · Impact · Effort]`**
- **Source:** Official link + release/date
- **What Changed:** Plain-language summary
- **Switchback UI Angle:** Exact files, rules, or components affected and recommended next step (e.g., open a GitHub issue, update `style-development`, or adopt in next component).
