# Switchback UI — Remaining Planning Notes & Open Items

Working planning notes for unimplemented features, component specs, and open architecture questions. Implemented foundations live directly in the codebase (`src/lib/scss/`, `AGENTS.md`, `.agents/skills/style-development/SKILL.md`, and `src/routes/docs/`).

## Theming, Config & Vite Plugin (Remaining)

- **Configurable, type-safe theme variants & Vite plugin:** Developers should be able to **add, replace, and exclude** contextual/theme colors, grid breakpoints, spacers, grid columns, and variant options (using `{ extend, replace, exclude }` patterns in the **Vite config / plugin**)—with **TypeScript** (`auto-imports.d.ts` / module augmentation) gracefully updating types and autocomplete to match.
- **Locale & RTL configuration (`en-US` default, Vite config):** Focus on **LTR** and **`en-US` (United States English)** as the default locale, while making **locale and RTL settings configurable via the Vite config / plugin** (using CSS logical properties keeps CSS-level RTL clean to enable).
- **Configurable default component props & settings (opt-in):** Allow developers to optionally set global default props on components (including compound/nested components like dialog sub-parts) and other app-wide settings via configuration (e.g., setting default variants, sizes, or styling behavior app-wide).
- **Opt-in component auto-importing (library + `globalDir`):** Support opt-in auto-importing of Switchback UI components (e.g., via the Vite plugin) so developers don't have to use it unless they want to, preserving tree-shaking—when enabled, components use a prefix (defaulting to **`S`**, e.g., `SButton`, customizable by developers) to avoid naming collisions. Also support an optional **`globalDir`** option to auto-import a consumer's local global components alongside library components.
- **Reactive theme store & `ThemeSwitch` component:** Back `[data-theme="..."]` with a reactive Svelte 5 theme store/API (`light` / `dark` / `system` cycling, `localStorage` persistence, live OS `prefers-color-scheme` sync) and a **`ThemeSwitch`** component (checkbox toggle, icon-button mode, and custom snippet mode).
- **Compact default density (PrimeVue-inspired) with comfortable mobile sizing:** Keep components reasonably compact by default on desktop (like PrimeVue) while scaling up cleanly for comfortable usability on mobile screens.

## Key Desired Components & Capabilities

- **Searchable Select / Combobox:** Native-feeling select control with search/filtering (**search input placed inside the dropdown menu** rather than inline in the main input, avoiding clutter when multiple chips are selected), **single & multi-select** (rendering selected items as dismissible chips/badges), **combobox functionality** (including adding/creating new items on the fly), **TreeView integration** for hierarchical options (TreeSelect), and support for **virtualization** or **progressive rendering** for large option lists.
- **TreeView (`TreeView`):** Standalone hierarchical tree component (not present in Bootstrap, essential for full web apps and reusable inside Select/Combobox).
- **Basic `Table` vs. `DataTable` (two separate components):**
  - **`Table`:** A lightweight, basic styled table component (or styling) for simple/unstructured tabular HTML—no structured data binding, sorting, or filtering overhead.
  - **`DataTable`:** An in-house structured data grid (avoiding heavy external engines like TanStack)—searchable, sortable, paginated, and virtualized for handling rich/large datasets cleanly.
- **Specialized, Data-Aware Inputs:** Purpose-built inputs that map cleanly back to real application data types/code (inspired by PrimeVue), sharing the global locale configured in the Vite config:
  - **Number Input (`NumberInput`)** — handles numeric values with locale-aware currency formatting, percentage formatting, and configurable decimal precision (fixed decimal places with rounding, or unrestricted/dynamic decimal places)
  - **Date / Date-Time / Time / Month / Year Inputs** — separate public components (`DateInput`, `DateTimeInput`, `TimeInput`, `MonthInput`, `YearInput`) sharing a common internal temporal engine for consistent cross-browser UI/behavior (avoiding native browser gaps like Firefox lacking `type="month"`), strict TypeScript types, better tree-shaking, and unified Vite-configured locale support
  - **Color Input (`ColorInput`)** — two-section picker with a **predefined colors** swatch section and a **custom colors** section (using an **HSL slider** UI, outputting a **hex** value), plus browser **EyeDropper API** support when available
- **Rich Text Editor & `SafeHtml`:** Powered by **Tiptap** (isolated on its own optional-peer subpath so apps that don't use it never bundle Tiptap), paired with a lightweight **`SafeHtml`** component that safely renders allowlist-sanitized HTML strings and TipTap JSON documents without requiring Tiptap on display-only views.
- **App Layout Shells & Navigation (`AppNav`, `SideNav`, `Navbar`):**
  - **`AppNav`:** Responsive app navigation shell (sticky mobile bottom bar on `< lg`, sticky desktop left icon rail on `lg+`, expandable `xl+` sidebar with brand, icon/avatar links, and collapse toggle).
  - **`SideNav`:** Sticky, independently scrolling desktop sidebar (`expandBreakpoint`) paired with a mobile drawer/offcanvas, toolbar, header, and action tools.
  - **`Navbar`:** Responsive top navbar with brand, toggler, collapse, nav links, dropdowns, and right-aligned actions.
- **Buttons (`Button` & `IconButton`):**
  - **`Button` (`BeButton`-inspired):** Standard text button with optional leading/trailing icons (`iconLeft`, `iconRight`) maintaining exact height parity with text-only buttons; width-preserving **`loading`** overlay (`boolean | 'border' | 'grow'`) that dims label opacity without layout jump and auto-sets `disabled` + `aria-busy="true"`; polymorphic **`href`** support (`<a>` vs. `<button>`); and semantic, `outline-*`, `ghost`, and theme-aware `surface-*` / `contrast` variants.
  - **`IconButton`:** Dedicated icon-only button component—enforcing a required accessible label (`aria-label` / `label`) in TypeScript for WCAG 2.2, keeping exact 1:1 height parity with `Button`, and defaulting to a **`ghost`** style (transparent background until hover/active).
- **Reorderable Lists (`SortableCards` / `SortableList`):** Drag-and-drop reorderable list/cards (ideally built in-house without SortableJS) with full keyboard reordering (`Arrow*` / `Home` / `End` + `aria-live` announcements) for WCAG 2.2 compliance.
- **Toast Notifications (`Toast`, `Toaster` & Reactive Store):** Pair `Toast` with a `<Toaster>` container and an imperative, reactive Svelte 5 store API (`.success()`, `.warning()`, `.danger()`, `.info()`, `.dismiss()`, `.clear()`) — _store naming convention to be standardized (e.g., `toaster` / `toasterStore` rather than `$`-suffixed names)_.
- **Developer Tools Suite (`DevToolbar`, `DevNote`, `DevMqHelper`, `Debug`):** Dev-only helpers (`import.meta.env.DEV` by default, isolated on an optional subpath such as `switchback-ui/dev` so production builds stay lean), including `--dev-toolbar-offset` coordination with sticky nav shells, floating breakpoint helper, dev callout notes, and a Shiki-highlighted JSON `Debug` inspector.

### Component & Helper Wishlist (Bootstrap 6 Review — In Progress)

- **Confirmed Components (`Yes`):** Accordion, Alert, **`AppNav`**, **AspectRatio**, Avatar, **AvatarGroup**, Badge, Breadcrumb, Button, Card, Chip _(included alongside Badge for now — investigate exact differences and whether styling should diverge)_, **`Col`**, **`Container`**, **`Debug`**, **`DevMqHelper`**, **`DevNote`**, **`DevToolbar`**, Dialog, Drawer, **`Dropdown`** _(chosen over `Menu` — covers trigger buttons/nav-links, custom headers, dividers, active states, and end alignment)_, **`Grid`** _(MVP CSS Grid / container-query layout companion to `Row` & `Col`)_, **`IconButton`**, **Image**, List group, Nav, **`Navbar`**, Popover, Progress, **`Row`**, **`SafeHtml`**, **SegmentedControl**, **`SideNav`**, **`SortableCards`**, Spinner, **Stack** _(component with a built-in default gap)_, Stepper, Tab, **`ThemeSwitch`**, Toast / **`Toaster`**, Tooltip, **TreeView**.
- **Maybe / Under Consideration:** Button group _(figure out how Pagination fits now that SegmentedControl is confirmed)_, Carousel, Close button, Collapse, Pagination, Scrollspy.
- **Needs More Review:** Nav overflow, Placeholder _(Skeleton loader)_, Toggler.
- **Helpers & Layout Patterns (Remaining):**
  - **Stacks:** **Yes** — implement `Stack` as a real component with a default gap, alongside `VStack` and `HStack` convenience wrappers.
  - **Position:** **Yes** — include positioning utilities/helpers.
  - **Icon link:** **Yes (soft)** — include if helpful, though icons should naturally align inline with text (e.g., inside paragraphs) by default.
- **Layout & Grid (Bootstrap 6-style):** **Implemented (`Container`, `Row`, `Col`) + Planned MVP (`Grid`, `Stack`)** — Bootstrap 6-style colon-prefix responsive classes (`.md:container`, `.md:col-6`, `.md:row-cols-3`, `.md:gap-4`), `.container-cap-<bp>` upper-bound modifiers (`fluid` + `cap` on `Container`), gap-powered Flexbox rows (`gap`, `gapX`, `gapY` unified with `.gap-*` / `.gap-x-*` / `.gap-y-*`), and upcoming `Grid` (CSS Grid + container queries) & `Stack` components.
- **Form Controls (In Progress):**
  - **Built-in `label`, `hint`, `hideLabel`, & required indicator (with escape hatch):** Form input components should accept a `label` prop (or snippet) out of the box and auto-generate/wire unique `id` ↔ `for` associations (e.g., via Svelte 5's `$props.id()`) so developers don't have to manually manage IDs—while still providing an escape hatch (omitting `label` and passing a custom `id` / `aria-label` / external `<label>`) when custom label markup or placement is needed. Also include:
    - Built-in **`hint` / helper text** prop auto-wired via `aria-describedby`.
    - Built-in **`hideLabel`** prop (`.visually-hidden` label for compact search/filter fields while remaining WCAG 2.2 accessible).
    - Built-in **required indicator** (e.g., visual `*` indicator on labels when `required` is set).
  - **Flexible Form Validation & `Form` Component (no forced dependency):**
    - Dedicated **`Form`** component to coordinate form submission state and child field validation.
    - **Native-like validation timing & focus management:** Follow native browser validation UX by **not displaying validation errors until after the user submits the form for the first time** (then re-validating as fields are edited so errors clear promptly), and **automatically focus the first invalid field on failed submit** (scrolling it into view if needed).
    - **Vuetify-style `rules` functions** out of the box (zero dependencies — array of `(value) => true | string` validators).
    - **Optional Zod integration** (ideally via the zero-dependency **Standard Schema** interface so Zod—and compatible validators like Valibot—work seamlessly without forcing Zod as a dependency).
    - Direct error-state props for server-side validation or external form libraries.
  - **No floating labels:** Intentionally exclude floating labels completely; stick with permanent external labels and link in the docs to [NN/g's "Placeholders in Form Fields Are Harmful"](https://www.nngroup.com/articles/form-design-placeholders/) (and [Web Form Design](https://www.nngroup.com/articles/web-form-design/)) explaining the UX rationale.
  - **Text field & Textarea:** Core text inputs. `TextField` can accept text-oriented `type` props (e.g., `text`, `email`, `tel`, `url`), while **keeping specialized input types as separate dedicated components** (e.g., `NumberInput`, `DateInput`, `ColorInput`, `PasswordInput`, `SearchInput`, etc.) for cleaner APIs and strict TypeScript value typing.
  - **Password input (`PasswordInput`):** **Yes** — dedicated component with a built-in show/hide visibility toggle.
  - **Search input (`SearchInput`):** **Yes** — dedicated search input component (rather than just a generic `TextField` variant).
  - **Radio & `RadioGroup`:** **Yes** — individual `Radio` component plus a `RadioGroup` component built on top of it (managing shared group name, fieldset/legend, and single selected value).
  - **Segmented Control (`SegmentedControl`):** **Yes** — treated similarly to radio buttons (single-select radio semantics with segmented styling).
  - **Checkbox & `CheckboxGroup`:** **Yes** — standalone `Checkbox` controls a `boolean` (`true`/`false`), while `CheckboxGroup` builds on top of `Checkbox` to control an array of selected items.
  - **Switch:** **Yes** — built essentially as a styled checkbox (`<input type="checkbox" role="switch">`) so it keeps native form/keyboard behavior with switch semantics.
  - **Number Input (`NumberInput`):** **Yes** — locale-aware numeric input (inheriting the global locale from the Vite config, unified with Date/Date-Time inputs) supporting currency formatting, percentage formatting, and decimal precision controls (fixed decimal places with rounding, or unrestricted/dynamic decimal places).
  - **Temporal Inputs (`DateInput`, `DateTimeInput`, `TimeInput`, `MonthInput`, `YearInput`):** **Yes** — separate public components built on a shared internal engine for consistent UI and behavior across all browsers (avoiding native gaps like Firefox lacking `<input type="month">`), strict TypeScript value typing, clean tree-shaking, and unified Vite-configured locale support.
  - **Color Input (`ColorInput`):** **Yes** — two-section color picker with a **predefined colors** section and a **custom colors** section using an **HSL slider** while outputting a **hex** value, progressively enhancing with the browser's **EyeDropper API** when supported.
  - **Select / Combobox (`Select` / `Combobox`):** **Yes** — searchable select supporting both single and multi-select (displaying selected items as dismissible chips/badges), with the **search input inside the dropdown panel** instead of the main input so multiple chips never clutter the control; includes combobox capabilities with on-the-fly item creation, TreeView integration (hierarchical / TreeSelect options), and virtualization/progressive rendering for large datasets.
  - **Dropzone (`Dropzone`):** **Yes** — dedicated dropzone component for file uploads.
  - **Range / Slider:** **Yes (nice-to-have)** — include a range slider control (single-value native `<input type="range">` baseline, with dual-thumb range as a potential enhancement).
  - **Input Masking on `TextField` (replacing standalone `PhoneInput`):** **Yes (nice-to-have)** — built directly into `TextField` so developers can define custom format masks with placeholders (e.g., phone numbers, dates, credit card numbers, social security numbers — inspired by PrimeVue).
  - **Deferred / Post-MVP considerations:** OTP / PIN input and Rating (revisit down the road only if needed).
  - **Input groups vs. Form adornments (Bootstrap 6 `form-adorn`):** **Lean No on general input groups**, **Yes on form adornments** — prefer Bootstrap 6's cleaner in-input adornment pattern (leading/trailing icons, labels, or action triggers) over traditional multi-element input groups, and only revisit an external trailing-button attachment if needed.
- **Data Display — `Table` & `DataTable` (In Progress):**
  - **Basic `Table` component (separate from `DataTable`):** Provide a lightweight, styled `Table` for unstructured/static tables where you don't need structured data arrays, sorting, or filtering—just clean Switchback UI table styling (compact density, borders, striping, responsive scroll).
  - **`DataTable` — Core / MVP confirmed:**
    - Typed columns with **custom cell snippets** (overriding rendered cell content cleanly).
    - **Sorting** with support for **custom sort comparator functions**.
    - **Global search & filtering**.
    - **Both Pagination and Virtualization** supported.
    - **Sticky headers enabled by default** + **horizontal scroll**.
    - **Loading & empty states** with built-in styling/snippets.
  - **Common App Features:**
    - **Row selection (checkbox-only — no whole-row click):** Handle row selection via a leading checkbox column (not clicking anywhere on the row), avoiding UX confusion and WCAG nested-interactive conflicts when rows contain links or action buttons.
    - **Expandable rows:** **Yes (important)** — support expandable detail rows (and evaluate how dynamic row-height measurement interacts with virtualization).
    - **Server-side / remote data modes:** **Optional / supported** via callbacks/hooks for remote sorting, filtering, and pagination.
    - **Column visibility toggling:** **Nice-to-have**.
    - **Clickable whole rows:** **No (avoid by default)** — same reason as row selection (conflicts with links/buttons inside cells).
  - **Advanced / Post-MVP Features:**
    - **State persistence:** **Yes (important)** — save/restore table state (sort, filters, page size, visible columns) cleanly.
    - **Inline editing:** **Yes** — support embedding Switchback UI form fields cleanly inside cells.
    - **Frozen / sticky columns:** **Nice-to-have** (likely achievable via CSS sticky utilities/classes).
    - **Column resizing & drag-to-reorder:** **Nice-to-have (later / post-MVP)**.
    - **Row grouping:** **Maybe (later / post-MVP)**.
    - **Export helpers (CSV / Excel):** **Out of core / app-level** — expose the current filtered/sorted rows cleanly so consuming apps can integrate their own CSV or ExcelJS export without adding export dependencies to Switchback UI.
- **Media & Images (Vuetify / Nuxt Image-inspired):**
  - **Aspect Ratio (`AspectRatio`):** **Yes**.
  - **Avatar & `AvatarGroup`:** **Yes** — include both single `Avatar` and stacked `AvatarGroup`.
  - **Image (`Image`) with build-time optimization (Nuxt Image-inspired):** **Yes (investigate Vite plugin integration)** — explore automatic build-time image resizing & format optimization (similar to Nuxt Image / `@sveltejs/enhanced-img` / `vite-imagetools`) so bundled images are automatically emitted at the right dimensions during build without manual resizing.
  - **Parallax:** **No** — not necessary for Switchback UI.
- **Utilities (Remaining):**
  - **Additional Bootstrap 6 utilities:** Fill out display, flex/grid alignment, positioning, sizing, overflow, and responsive breakpoint variants beyond the baseline spacing/color/typography/elevation helpers.
  - **`space-x-*` / `space-y-*`:** **Maybe (tentative)** — keep under consideration alongside `gap-*` and `Stack`.

## Quality, Testing & Documentation (Remaining)

- **Agent / LLM-friendly consumer DX (`llms.txt`):** Generate and ship a top-level `llms.txt` in the npm package from the `mdsvex` docs alongside strongly typed component APIs.
- **Thorough testing:** Add thorough unit, interaction, and accessibility test coverage across components.
- **Documentation site (remaining work):**
  - **Hosting & deployment:** Deploy to **Cloudflare Pages** at **`switchback-ui.pages.dev`** initially (with a custom domain like `switchback-ui.dev` or `.com` later), auto-deploying on new package releases merged to `main` (with preview deploys for `dev` / feature branches).
  - **Component page structure (inspired by `@winkintel/bootstrap-svelte` docs):**
    1. **Introduction:** Overview of what the component family is generally used for.
    2. **Interactive playground:** A live form of controls that updates how the component is rendered right on the page.
    3. **Examples & code usage:** Dedicated example sections below the playground, each rendering a real example component paired with the exact source code that produces it.
    4. **API reference (one or more per page):** Props, snippets, events, and types for each component in that family—grouping closely related components on the same page where appropriate (e.g., **Tables** → `Table` + `DataTable`; **TreeViews** → `TreeView` + `TreeViewItem`; **Buttons** → `Button` + `IconButton`).
- **Migration & upgrade guides:**
  - **Public "Migrating from Bootstrap" page (in Switchback docs):** Expand coverage of Bootstrap 5/6 → Switchback UI changes as components ship (`Modal`/`Offcanvas` → `Dialog`/`Drawer`, input groups → form adornments, etc.).
  - **Personal migration guide / skill (separate in `ngb-agents`):** Tailored to upgrading Nathan's own apps (`jot`, `blaylock.family`, `nathanblaylock.com`) from `@ngblaylock/bootstrap-extensions` + `@winkintel/bootstrap-svelte` (`Be*`/`B*` → Switchback, `base-*` → `surface-*`, `toaster$` → standardized store, Vite plugin config swaps).

## Icons (Open Question)

- **Undecided on icon library/approach**, with clear constraints and goals:
  - **No runtime API icon fetching:** Dislikes runtime Iconify API fetches because icons loading asynchronously can pop in and cause layout shift (CLS) on page load.
  - **Goal:** Instant, zero-layout-shift icons (e.g., bundled/compile-time SVGs or user-supplied icon slots/snippets).
  - **Out-of-the-box default icon stack:** Choose a default icon stack to power built-in component UI icons (e.g., dropdown select chevrons, accordion toggles, close buttons) out of the box _(exact default stack still to be chosen)_.
  - **Configurable icon-set adapters / overrides:** Provide a clean way for developers to specify their preferred icon set globally (e.g., **Font Awesome**, **Material Design Icons**, **Simple Line Icons**, or custom SVGs/snippets) so built-in component icons automatically match the rest of their app.
  - **Promising direction — Iconify component + build-time SVG preloading:** Include an Iconify component (setting a default icon set through it), paired with a build-time step during `npm run build` (e.g., via the Vite plugin / `unplugin-icons` / offline `addCollection` bundling) that preloads all used SVGs so production makes **zero** runtime API calls and has zero layout shift.

## Performance & Bundle Size

- **Tree-shaking:** Components and utilities should be tree-shakeable so consuming apps only ship what they use.
- **Unused CSS pruning / optimization:** Support CSS pruning (e.g., PostCSS / PurgeCSS, modular CSS imports, or on-demand CSS generation) so apps don't have to bundle unused classes and styles.

## Distribution, Licensing & Philosophy

- **npm package (`switchback-ui`):** Planned to be published unscoped as **`switchback-ui`** on npm, using `package.json` subpath `exports` (e.g., `switchback-ui`, `switchback-ui/vite`, `switchback-ui/scss`, `switchback-ui/dev`, `switchback-ui/rich-text`).
- **100% Free Forever (No "Pro" Tier / Store):** No paywalled or "Pro" components—explicitly avoiding paid-store models like **PrimeVue's PrimeStore**. Every component is completely free and available to everyone forever.
- **Focused, no-bloat scope (explicitly out of scope: Maps & Charts):** Keep Switchback UI one simple, solid UI component library—no selling templates, upsell side projects, or commercial ecosystem bloat. Explicitly **exclude** heavy, opinionated, domain-specific widgets such as **Maps** and **Charts** (heat maps, pie charts, sparklines, etc.), leaving those to dedicated libraries.
- **Docs monetization (later / optional):** Possibly **Carbon Ads** on the documentation site down the road, but not right away.

## Dependency Philosophy

- **Minimize third-party dependencies:** Keep dependencies as low as possible to avoid upstream maintenance burden and preserve full control.
- **Build in-house when practical:** Prefer writing custom Svelte/native logic over adding dependencies like **Floating UI** (or **SortableJS**) wherever feasible.
- **Pragmatic exceptions:** Accept external dependencies only where rebuilding from scratch isn't realistic—such as **Tiptap** for the rich text editor.

## Rollout & Phasing

- **Component roadmap & MVP baseline:** Compile a list of strong components to integrate, split into:
  1. **Baseline / MVP components** — what to build and ship first.
  2. **Post-MVP / future components** — ideas and richer additions to tackle later.
- **Versioning & beta strategy:**
  - Ship an initial **`0.0.1`** release labeled as beta / experimental while iterating on the design and APIs.
  - Expect possible breaking changes across pre-1.0 (`0.0.x` / `0.x`) updates.
  - **`1.0.0`** signals a stable, production-ready API.

## Open Items & Next Steps

- [ ] Decide on a zero-layout-shift **icon strategy**.
- [ ] Investigate **build-time image optimization** (`Image` component + Vite plugin / `vite-imagetools` / `@sveltejs/enhanced-img` patterns) for automatic resizing of local images—and whether optional CDN/provider adapters should be supported for remote URLs.
- [ ] Decide **RTL & internationalization implementation depth**: default to LTR and `en-US` with Vite config support for locale/RTL, and determine how far to take RTL component mirroring/QA in MVP vs. later releases.
- [ ] Investigate **Badge vs. Chip**: clarify exact API, interactivity, and whether they should share or diverge in styling.
- [ ] Decide on **public Svelte 5 store naming conventions** (e.g., `toaster` / `toasterStore` / `themeStore` vs. `$`-suffixed names) so exported stores follow clean community conventions.
- [ ] Add a **Privacy Policy** page to the documentation site and link it from the footer ([Issue #77](https://github.com/ngblaylock/switchback-ui/issues/77)).
- [ ] Draft the full **component list** and split it into **MVP (v1 baseline)** vs. **later releases**.
