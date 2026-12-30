# Consumer Critique Scenarios & Checklists

Run every applicable check below during a `consumer-critique` pass.

## 1. Reading Level Check (≤ 5th-Grade Target for Prose)

Apply this to **explanatory sentences, descriptions, callouts, and guidance** (never dumb down exact API names, prop names, CSS tokens, or code):

- **Short sentences:** Aim for ~10–15 words per sentence. Split multi-clause sentences.
- **Simple words:** Prefer everyday words (_use_ instead of _utilize_, _change_ instead of _override/mutate_, _shows_ instead of _renders/displays_, _helps_ instead of _facilitates_, _works with_ instead of _interoperates with_).
- **Lead with what it does:** State what the component or prop does in plain words first, then give technical specifics if needed.
- **Concrete before/after:** Whenever flagging dense prose, provide a crisp plain-English rewrite.

## 2. AI Readability (Zero-Shot Test)

Pretend you are an LLM with only the docs page, TypeScript types, and `llms.txt`:

- Are exact `import { ... } from 'switchback-ui';` statements shown near the top?
- Are default values explicit for every optional prop and CSS custom property?
- Could an AI hallucinate a plausible prop name (e.g., `isDisabled`, `iconLeft`, `fullWidth`, `pill`) because the docs don't clearly state the idiomatic Switchback pattern (e.g., composing `<Icon>` children or utility classes)?
- Do playground code snippets and `Demo*.svelte` files use idiomatic, copy-pasteable Svelte 5 (no internal-only imports, valid props, clean formatting)?
- Is there any mismatch between `+page.md` API tables, exported TypeScript types, and `llms.txt`?

## 3. Consumer "Jobs-to-be-Done" Stress Test

Test at least **6 realistic scenarios** against the public API and docs — flag any scenario that is impossible, awkward, or undocumented:

1. **Composition:** Putting icons, badges, spinners, or custom snippets inside or beside the component.
2. **Forms & real data:** Using the component inside a `<form>` (submit vs. button type, validation state, `name`/`value`, binding, disabled/readonly).
3. **Styling escape hatches:** Adding custom `class`, `style`, or overriding `--s-*` CSS custom properties on a parent container vs. directly on the element.
4. **Polymorphism & navigation:** Turning an action into a link (`href`), customizing the rendered element (`as`), or getting a DOM `ref`.
5. **Weird content & layout edges:** Very long text, wrapping/truncation, empty children, narrow mobile viewports, or placing multiple controls side by side (control-height alignment).
6. **Responsive & state control:** Controlling behavior across breakpoints or integrating with external state (e.g., controlled vs. uncontrolled state, async loading).
7. **TypeScript ergonomics:** Passing extra native HTML attributes (`...rest`), event handlers, or narrow custom theme/color overrides via `SwitchbackTypeOverrides`.

## 4. Cross-Component Consistency Audit

Compare against 2–3 existing Switchback UI components:

- Do shared concepts use the exact same prop names and option values (`color`, `variant`, `size`, `disabled`, `loading`, `ref`, `as`, `href`)?
- Do CSS custom properties follow the same `--s-<component>-<property>` naming and inheritance pattern?
- Do interactive controls align cleanly via shared `--s-control-height-{sm,md,lg}` tokens?
- Does the docs page follow the standard section structure, alphabetical API tables (`...rest` last), and clean generic placeholder data (e.g., `Alex Rivera`, never personal names)?

## 5. Light, Dark & Custom Theme Parity

Inspect styles, tokens, and demos across `light`, `dark`, and custom `[data-theme="..."]` scopes:

- Does the component rely on theme-adaptive tokens (`surface`, `inverse`, `--s-<role>-on`, `--s-<role>-text`) rather than assuming a light background?
- Are hover, active, focus, selected, and disabled states clearly distinguishable in **both** light and dark modes (not washed out in dark mode or invisible in light mode)?
- Do borders, subtle backgrounds, dividers, shadows/elevation, and ghost/outline variants hold up equally well in dark mode?
- Can a consumer wrap just a single section in `[data-theme="dark"]` or `[data-theme="custom"]` and have the component adapt cleanly without leaking styles?
