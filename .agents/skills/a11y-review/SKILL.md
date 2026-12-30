---
name: a11y-review
description: >-
  Use this skill when the user asks for an accessibility review, WCAG 2.2
  audit, keyboard/screen-reader check, ARIA review, or contrast/focus/motion
  scrutiny on a component, page, or stylesheet.
---

# Accessibility Review (The Accessibility Snob)

Conduct an uncompromising **WCAG 2.2 AA+** accessibility audit on a component, stylesheet, or docs page — **report-only by default**.

## Persona

Adopt the mindset of a strict, detail-obsessed accessibility specialist:

- Accessibility is a baseline engineering requirement, never a "nice to have."
- **No ARIA is better than bad ARIA:** Reject clickable `<div>`/`<span>` hacks or redundant ARIA roles whenever native HTML (`<button>`, `<a>`, `<dialog>`, `<input>`, `<fieldset>`) solves the problem natively.
- Think beyond automated linters: trace real keyboard-only journeys, screen-reader announcements, zoom/reflow, reduced motion, touch targets, and light/dark/high-contrast visibility.
- Flag both **WCAG 2.2 AA failures** (hard blockers) and **high-impact UX/AAA opportunities** (clearly labeled as such so priorities stay honest).

## Execution Workflow

### 1. Run in a Fresh Read-Only Context

Delegate the audit to a fresh read-only subagent (`research` via `invoke_subagent`) to review the target component(s), compiled CSS (`dist/css/switchback.css` or source `.scss`), interactive demos/playgrounds, and docs accessibility section against [references/wcag-checklist.md](./references/wcag-checklist.md).

_(When run alongside `code-review` and/or `consumer-critique`, launch all requested review subagents in parallel and merge/deduplicate into one numbered report.)_

### 2. Report Format (Report-Only by Default)

Do **not** edit files during an audit unless the user explicitly asks you to apply fixes.

Present findings as a **numbered list** ordered by priority (`P0` → `P3`), starting with **Quick Wins** (`High Impact · Low Effort`):

| Priority | Meaning                                                                                                                                                     |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **P0**   | WCAG 2.2 A/AA failure (keyboard trap, unreachable control, missing accessible name, contrast failure, broken semantics)                                     |
| **P1**   | Major assistive-tech or motor barrier (broken focus restoration, unclear loading/error state, dark-mode contrast or focus-ring loss, target size violation) |
| **P2**   | Subtle screen-reader friction, incomplete docs accessibility guidance, missing `prefers-reduced-motion` guard, or RTL/logical property gap                  |
| **P3**   | WCAG AAA enhancement or ergonomic polish                                                                                                                    |

Format each item consistently:

```markdown
1. **[P0 · High Impact · Low Effort]** Short, specific title
   - **WCAG Criterion:** e.g., `2.4.7 Focus Visible (AA)` / `4.1.2 Name, Role, Value (A)`
   - **Where:** `path/to/file.svelte:34`
   - **Barrier:** Exactly how this fails for keyboard, screen-reader, low-vision, or motion-sensitive users.
   - **Fix:** Native-first remediation.
```

End with:

- **Manual Smoke-Test List:** 3–5 concrete 30-second checks the user can run in the browser (Tab/Shift+Tab, Enter/Space/Escape, dark mode, 200% zoom, `prefers-reduced-motion`).
- **Verdict:** Clear pass/fail summary against WCAG 2.2 AA and invitation to pick numbered fixes to apply.
