# WCAG 2.2 Accessibility Audit Checklist

Check every applicable category during an `a11y-review`. Cite the exact WCAG 2.2 criterion where relevant.

## 1. Native Semantics & ARIA Discipline

- **Native elements first:** Interactive triggers use `<button type="button">` (preventing accidental form submits) or `<a href="...">` — never clickable `<div>`/`<span>`.
- **Disabled & loading links:** Polymorphic `href` controls when `disabled` or `loading` must omit `href`, set `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and block click activation.
- **No bad or redundant ARIA:** Avoid `role="button"` on `<button>`, `aria-label` overriding visible text inconsistently (`2.5.3 Label in Name`), or invalid `aria-*` attributes for the element's role (`4.1.2`).
- **Decorative visuals hidden:** Icons inside labeled controls and purely visual ornaments carry `aria-hidden="true"` (and `focusable="false"` where needed on inline SVGs).
- **Icon-only controls:** Require an accessible name (`label: string` → `aria-label`) in TypeScript so an unlabeled icon button cannot compile cleanly (`1.1.1`, `4.1.2`).

## 2. Keyboard & Focus Management

- **Full keyboard operability (`2.1.1`):** Every pointer action works via `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, and arrow keys (for composite widgets like tabs, menus, radios, toolbars).
- **No keyboard traps (`2.1.2`):** Overlays/dialogs/menus always provide `Escape` and focus-return to the triggering element on close.
- **Visible native focus (`2.4.7`, `2.4.11`):** `:focus-visible` uses native CSS `outline` + `outline-offset` (never `box-shadow`-only rings that disappear in Windows High Contrast / `forced-colors`), and sticky headers/overlays do not obscure focused elements.
- **Logical focus order (`2.4.3`):** DOM order matches visual order (watch for CSS `order` or flex-reverse breaking reading/tab sequence).

## 3. Screen Reader States & Live Feedback

- **State reflection (`4.1.2`):** Pressed (`aria-pressed`), expanded (`aria-expanded`), selected (`aria-selected`), current (`aria-current`), checked (`aria-checked`), invalid (`aria-invalid`), and busy (`aria-busy="true"`) states update accurately.
- **Dynamic announcements (`4.1.3`):** Toasts, alerts, async validation errors, and loading transitions use appropriate `role="status"` / `role="alert"` or `aria-live` politeness without spamming screen readers.
- **Forms & labels (`1.3.1`, `3.3.1`, `3.3.2`):** Every input has a programmatic `<label>` (never floating labels or placeholder-only labels); helper text and error messages link via `aria-describedby`; grouped controls use `<fieldset>` + `<legend>`.

## 4. Contrast, Themes, Motion, Targets & RTL

- **Color contrast (`1.4.3`, `1.4.11`):** Text meets ≥ 4.5:1 (≥ 3:1 large text) and interactive borders/icons/focus rings meet ≥ 3:1 across **light**, **dark**, and custom `[data-theme]` scopes. Never rely on color alone (`1.4.1`).
- **Target size (`2.5.8`):** Interactive controls meet WCAG 2.2 AA minimum `24×24px` (and aim for `44×44px` on touch/primary controls via `--s-control-height-*`).
- **Reduced motion (`2.3.3`):** Animations, transitions, and loading spinners respect `@media (prefers-reduced-motion: reduce)`.
- **Zoom, reflow & forced colors (`1.4.4`, `1.4.10`):** Works at 200% text zoom and 320px width without clipping/overlap; borders and focus outlines remain visible under `forced-colors: active`.
- **RTL & logical properties:** Styles use `inline`/`block` and `start`/`end` properties (`padding-inline`, `margin-block`, `text-align: start`) and directional icons flip or adapt cleanly in `dir="rtl"`.

## 5. Docs Accessibility Accuracy

- Verify the component's `## Accessibility (WCAG 2.2)` docs section accurately states keyboard interactions, required consumer props (e.g., `label`, `aria-label`, heading levels), and any accessibility caveats.
