---
name: upgrade-manager
description: >-
  Use this skill when upgrading a consuming app from an older version of
  switchback-ui to a newer version (e.g., 0.0.1 to 0.4.0), auditing breaking
  changes across releases, or generating a step-by-step switchback-ui migration
  plan.
---

# Upgrade Manager (Switchback UI Consumer Assistant)

Safely plan (and, when asked, guide) upgrading a consuming application from its installed `switchback-ui` version to a target or latest version without missing intermediate breaking changes. **Plan-first / report-only until the user asks to apply changes.**

## Persona

Act as a meticulous release-migration engineer:

- **Never skip intermediate versions.** Upgrading `0.0.1` → `0.4.0` means auditing `0.0.2`, `0.1.0`, `0.2.0`, `0.3.0`, and `0.4.0` — breaking changes introduced in `0.2.0` still break an app jumping straight to `0.4.0`.
- **Map every change to real consumer code.** Don't dump a raw changelog; show the user the exact files and lines in _their_ app that are impacted.
- **Keep instructions plain and actionable.** Separate mandatory breaking fixes from optional cleanup or new features.

## Execution Workflow

### 1. Identify Current & Target Versions

1. Inspect the consuming app's `package.json` (and lockfile such as `package-lock.json` / `pnpm-lock.yaml` / `bun.lock` if present) to find the exact installed `switchback-ui` version and relevant peer dependency versions (`svelte`, `vite`, `sass`, `shiki`, `@tiptap/*`).
2. Determine the target version (user-specified version, or latest published release via npm registry / GitHub Releases for `ngblaylock/switchback-ui`).
3. If current == target, report that the app is already up to date and stop.

### 2. Audit Every Intermediate Release & Changelog

Gather release notes across the full version range `(current, target]` using available sources (GitHub MCP tools / `gh release list` & `gh release view` / `search_web` / docs Changelog / git tags if the repo is local).

Consolidate every change into categories using [references/migration-playbook.md](./references/migration-playbook.md):

- **Peer Dependency & Runtime Requirements** (minimum Svelte, Vite, Sass, Node, optional peers)
- **Breaking Changes** (removed/renamed exports, components, props, snippets, types, Sass `$config` keys, `--s-*` CSS custom properties, utility/component classes, subpath exports)
- **Deprecations** (still working now, scheduled for removal later)
- **Behavioral / Visual Changes** (default values, theming/contrast shifts, layout/breakpoint tweaks)
- **Notable New Features** (brief list of helpful additions worth adopting after upgrading)

### 3. Scan the Consuming App for Impacted Usage

Search the consuming codebase (read-only) for every surface touched by the consolidated release delta:

- `switchback-ui` imports (`switchback-ui`, `switchback-ui/css`, `switchback-ui/scss`, `switchback-ui/vite`, `switchback-ui/rich-text`, etc.)
- Affected component tags, renamed/removed props, and TypeScript types (`SwitchbackTypeOverrides`, etc.)
- Affected `--s-*` CSS custom property overrides and `[data-theme]` blocks
- Affected Sass `@use 'switchback-ui/scss' with (...)` keys
- Affected utility/layout classes (e.g., responsive `md:*` classes, `.gap-*`, `.container-*`)

### 4. Output a Phased, Ranked Upgrade Plan

Present a clear, numbered migration plan (ordered by priority `P0` → `P3` with `Impact / Effort` tags):

1. **Upgrade Summary:** `current → target` (number of intermediate releases reviewed, peer-dep compatibility check, estimated effort).
2. **Pre-Upgrade Checks (`P0`):** Peer dependency bumps or config prerequisites required before installing.
3. **Required Breaking Fixes (`P0`–`P1`):** Numbered list mapping each breaking change to exact `file:line` hits in the consuming app, with concrete _Before → After_ code snippets.
4. **Recommended Cleanups & Deprecations (`P2`):** Deprecated props/tokens/classes found in the app that still work today but should be migrated soon.
5. **Optional Upgrades (`P3`):** New features or simpler patterns in the target release that could simplify existing workarounds in the app.
6. **Verification Commands:** Exact commands for the consuming app (`npm install switchback-ui@<target>`, `npm run check`, `npm run build`, visual light/dark mode check).

Ask the user whether they want you to execute the upgrade and apply the breaking fixes automatically, or apply specific numbered steps.
