# Switchback UI Upgrade & Migration Playbook

Reference checklist for scanning a consuming application during an `upgrade-manager` run, plus changelog standards that keep future upgrades machine-readable.

## 1. Consuming App Scan Matrix

Check every surface where `switchback-ui` integrates into a consuming app:

| Surface                      | Patterns to Search                                             | Common Breaking Changes                                                                                        |
| ---------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Package & Peers**          | `package.json`                                                 | Minimum `svelte`, `vite`, `sass`, optional `shiki` / `tiptap` ranges                                           |
| **JS/TS Imports**            | `from 'switchback-ui`                                          | Renamed/removed components, types, or subpath exports (`./vite`, `./rich-text`)                                |
| **Svelte Markup**            | `<SButton`, `<Button`, renamed props                           | Prop renames, removed values, bare boolean changes, snippet signature changes, polymorphic `as`/`href` changes |
| **Type Augmentation**        | `SwitchbackTypeOverrides`                                      | Updated theme/color/breakpoint module augmentation interfaces                                                  |
| **CSS Entry Imports**        | `switchback-ui/css`, `switchback-ui/css/min`                   | Changed CSS entry paths or `@layer switchback.*` ordering                                                      |
| **Sass Config**              | `@use 'switchback-ui/scss' with (`                             | Renamed `$config` variables (`$prefix`, `$colors`, `$palette`, `$surface`, `$themes`, breakpoints)             |
| **CSS Custom Properties**    | `--s-` (or custom `$prefix`)                                   | Renamed/removed global or component tokens, inheritance changes                                                |
| **Utility & Layout Classes** | `container`, `row`, `col`, `gap-`, `bg-`, `fg-`, `[data-theme` | Breakpoint prefix changes, utility renames, theme attribute changes                                            |
| **Vite Plugin**              | `switchback-ui/vite` in `vite.config.*`                        | Auto-import prefix (`S*`) or plugin option changes                                                             |

## 2. Changelog Parsing Rules

- Always collect releases in **chronological order** (`oldest → newest`) across `(installed, target]`.
- Track **chained renames** (e.g., if `0.1.0` renamed `foo` → `bar` and `0.3.0` renamed `bar` → `baz`, report the net migration `foo` → `baz` so the consumer doesn't migrate twice).
- Flag any **unreleased or undocumented gaps** (e.g., if a minor version tag exists without release notes, inspect the GitHub compare diff between tags before declaring it safe).

## 3. Maintainer Note: Keeping Releases Upgrade-Friendly

When authoring Switchback UI release notes (`## What's Changed in <version>`), include these exact subheadings whenever applicable so `upgrade-manager` can parse upgrades deterministically:

- `### Breaking Changes` — list exact old → new names for components, props, types, Sass variables, CSS custom properties, and utility classes.
- `### Deprecations` — state what is deprecated, its replacement, and the target removal version.
- `### Migration Notes` — brief _Before → After_ snippet for non-trivial upgrades.
- `### New Features` / `### Bug Fixes` — concise consumer-facing summaries.
