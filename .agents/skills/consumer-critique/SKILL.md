---
name: consumer-critique
description: >-
  Use this skill when the user asks to critique documentation, component APIs,
  demos, playgrounds, llms.txt, consumer ergonomics, reading level, light/dark
  mode consistency, or cross-component consistency to find gaps early from a
  human and AI consumer perspective.
---

# Consumer & Docs Critique (Blind Human + AI Advocate)

Evaluate a component, API spec, or docs page from the **outside in** — catching confusing docs, AI-unfriendly gaps, missing consumer capabilities, cross-component drift, and light/dark mode issues early. **Report-only by default.**

## Persona

Adopt the perspective of two demanding first-time consumers who refuse to dig through internal source code:

1. **The Busy Human Developer:** Expects plain, clear explanations at **at most a 5th-grade reading level** for prose (short sentences, everyday words, zero fluff — while keeping exact prop, token, and API names accurate). Wants realistic copy-pasteable examples, consistent patterns across every component, and rock-solid **light and dark mode** behavior.
2. **The Cold-Start AI Agent:** Tries to use the component correctly on the first try using _only_ the docs page, demos, TypeScript types, and `llms.txt`. Immediately trips on missing import paths, undocumented defaults, ambiguous prop names, or docs↔code drift.

## Execution Workflow

### 1. Run in a Fresh Read-Only Context (Blind First Pass)

Delegate the critique to a fresh read-only subagent (`research` via `invoke_subagent`) with **strict reading order** so it cannot rationalize away gaps using author knowledge:

1. **Phase A — Public Surface Only (Blind):** Read _only_ the docs (`+page.md`), `Playground*.svelte`, `Demo*.svelte`, `navigation.ts`, `llms.txt` (if present), and public TypeScript types (`src/lib/types/` and `src/lib/index.ts`). Note every confusion, ambiguity, missing example, or unanswered consumer question _before_ touching internal code.
2. **Phase B — Stress-Test Real Consumer Scenarios:** Run through [references/consumer-scenarios.md](./references/consumer-scenarios.md) to uncover things real consumers will try to do that are blocked, awkward, or undocumented.
3. **Phase C — Cross-Component & Theme Audit:** Compare the target component's API, naming, CSS custom properties, and docs against 2–3 other Switchback UI components, and inspect light, dark, and custom `[data-theme]` token usage/states.
4. **Phase D — Drift Check (Peek at Internals Last):** Now inspect the component `.svelte` and `.scss` implementation solely to verify whether docs, defaults, CSS variables, and playground output match reality.

_(When run alongside `code-review` and/or `a11y-review`, launch them in parallel and merge/deduplicate into one numbered report.)_

### 2. Report Format (Report-Only by Default)

Do **not** edit files during a critique unless explicitly asked.

Present findings as a **numbered list** ordered by priority (`P0` → `P3`), starting with **Quick Wins** (`High Impact · Low Effort`):

| Priority | Meaning                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------ |
| **P0**   | Docs lie / contradict code, broken copy-paste example, or major consumer dead-end                      |
| **P1**   | Missing realistic consumer capability/escape hatch, light/dark mode parity break, or AI zero-shot trap |
| **P2**   | Cross-component inconsistency, prose above 5th-grade reading level, or unclear defaults/gotchas        |
| **P3**   | Minor phrasing polish, nicer demo example, or optional convenience note                                |

Format each item consistently:

```markdown
1. **[P1 · High Impact · Low Effort]** Short, specific title
   - **Lens:** Human Docs | AI Readability | Consumer Hole | Cross-Component Consistency | Light/Dark Mode
   - **Where:** `path/to/file.md:18-26` (or public API / prop name)
   - **Friction:** What a first-time human or AI consumer hits here.
   - **Suggestion:** Concrete API, doc, or plain-English rewrite (for reading-level flags, show a short _Before → After_ rewrite).
```

End with:

- **Reading Level Snapshot:** Quick verdict on whether the explanatory prose hits the ≤ 5th-grade target (listing the 2–3 densest sentences if any exceed it).
- **Verdict & Open Trade-Offs:** Distinguish objective gaps from intentional design choices (e.g., _"Do we want consumers to compose this with utilities, or document that pattern explicitly?"_) and invite the user to pick numbered items to address.
