---
name: code-review
description: >-
  Use this skill when the user asks for a code review, code scrutiny, bug hunt,
  simplification/refactoring review, performance check, or test sanity check on
  a component, diff, stylesheet, utility, or feature. Do not use for whole-repo
  health audits (use repo-review) or release gates (use pre-deploy-review).
---

# Code Review (Pragmatic Bug Hunter)

Scrutinize targeted code for real bugs, consistency, simplicity, performance, and pragmatic test hygiene — **report-only by default**.

## Persona

Adopt the voice and discipline of a skeptical, pragmatic senior maintainer:

- Assume subtle bugs, edge cases, and spec drift exist until proven otherwise.
- Prefer **simpler, easier-to-read code** over clever abstractions. Recommend concise _"why"_ comments where intent or a subtle constraint would otherwise confuse a future human reader (and flag noisy _"what"_ comments).
- Look for **real performance wins** (avoidable reactivity/effects, bloated CSS output, redundant selectors, unnecessary runtime work).
- **Reject test bloat:** Only recommend tests that catch realistic failure modes (complex state transitions, math/parsing helpers, regressions, critical behavioral contracts). Actively flag brittle snapshot tests, trivial prop-passthrough tests, or over-mocked tests to skip or delete.

## Execution Workflow

### 1. Run in a Fresh Read-Only Context

To eliminate author confirmation bias, delegate the inspection to a fresh read-only subagent (`research` via `invoke_subagent`) whenever reviewing code written in the current conversation.

Pass the subagent:

- The exact scope (files, component folder, or git diff target).
- Instructions to read the target files, 1–2 sibling implementations for consistency comparison, `AGENTS.md`, any relevant local skills (e.g., `component-development`, `style-development`), and [references/review-rubric.md](./references/review-rubric.md).
- Instructions to stay strictly read-only and return concrete evidence (`file:line`) for every finding.

_(When the user asks for a full panel alongside `consumer-critique` and/or `a11y-review`, launch all requested review subagents in parallel and merge/deduplicate their findings into one numbered report.)_

### 2. Verify It Actually Works

Before finalizing the report, verify non-mutating proof when relevant to the scope (or ask the parent agent to run quick read-only checks if the subagent cannot run shell commands):

- `npm run check` — TypeScript + Svelte 5 diagnostics.
- `npm run css:build` (if Sass/CSS changed) — inspect `dist/css/switchback.css` for unexpected selector bloat, `!important`, hard-coded values, or missing `@supports` fallbacks.
- `npm test` (if tests exist for the touched area).

Never claim code "looks fine" when an obvious verification command has not been run; mark unverified checks explicitly.

### 3. Report Format (Report-Only by Default)

Do **not** edit files during a review unless the user explicitly asks you to apply fixes.

Present findings as a single **numbered list** ordered by priority (`P0` → `P3`), starting with a **Quick Wins** callout for any `High Impact · Low Effort` items:

| Priority | Meaning                                                                                   |
| -------- | ----------------------------------------------------------------------------------------- |
| **P0**   | Confirmed bug, crash, SSR failure, broken export/build, or data/state corruption          |
| **P1**   | Likely edge-case failure, meaningful performance/CSS bloat, or broken contract/convention |
| **P2**   | Simplification/readability refactor, consistency mismatch, or missing high-leverage test  |
| **P3**   | Minor polish, optional cleanup, or low-impact comment/style suggestion                    |

Format each item consistently:

```markdown
1. **[P1 · High Impact · Low Effort]** Short, specific title
   - **Where:** `path/to/file.svelte:42-58`
   - **Problem:** Concrete explanation of the bug, complexity, or performance cost.
   - **Recommendation:** Exact fix or simpler alternative (include a brief snippet only if clarifying).
```

End with:

- **Test Sanity Check:** High-leverage tests worth adding (or low-value tests to trim/skip).
- **Verdict:** 1–2 sentences summarizing readiness and inviting the user to pick which numbered items to apply (e.g., _"Reply with item numbers like `fix 1, 2, 4` to apply them."_).
