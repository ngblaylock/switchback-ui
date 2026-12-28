export type Phase = 'MVP' | 'Post-MVP' | 'Under Review';

export interface NavItem {
	label: string;
	href: string;
	badge?: string;
}

export interface NavGroup {
	title: string;
	items: NavItem[];
}

export interface OutlineSection {
	id: string;
	heading: string;
	summary: string;
	bullets: string[];
}

export interface DocsPageSpec {
	slug: string;
	title: string;
	group: string;
	status: string;
	lead: string;
	sections: OutlineSection[];
}

export interface ComponentSpec {
	name: string;
	phase: Phase;
	summary: string;
	notes?: string;
}

export interface ComponentCategory {
	slug: string;
	title: string;
	lead: string;
	subpath?: string;
	components: ComponentSpec[];
}

export const semanticColors = [
	{ role: 'brand', token: '--s-brand', hex: '#22193e', contrast: '16.45:1' },
	{ role: 'accent', token: '--s-accent', hex: '#da3c10', contrast: '4.53:1' },
	{ role: 'success', token: '--s-success', hex: '#237c13', contrast: '5.30:1' },
	{ role: 'info', token: '--s-info', hex: '#0e66aa', contrast: '6.00:1' },
	{ role: 'warning', token: '--s-warning', hex: '#a3630a', contrast: '4.83:1' },
	{ role: 'danger', token: '--s-danger', hex: '#ac0c1c', contrast: '7.44:1' }
] as const;

export const navGroups: NavGroup[] = [
	{
		title: 'Getting Started',
		items: [
			{ label: 'Philosophy', href: '/docs/philosophy' },
			{ label: 'Installation', href: '/docs/installation' },
			{ label: 'Configuration', href: '/docs/configuration' },
			{ label: 'Migrating from Bootstrap', href: '/docs/migrating-from-bootstrap' }
		]
	},
	{
		title: 'Foundations',
		items: [
			{ label: 'Theming & Color Modes', href: '/docs/theming' },
			{ label: 'Layout & Grid', href: '/docs/layout' },
			{ label: 'Utilities & Elevation', href: '/docs/utilities' },
			{ label: 'Accessibility (WCAG 2.2)', href: '/docs/accessibility' }
		]
	},
	{
		title: 'Components',
		items: [
			{ label: 'All Components & Scope', href: '/docs/components' },
			{ label: 'Buttons & Actions', href: '/docs/components/buttons' },
			{ label: 'Form Controls', href: '/docs/components/forms' },
			{ label: 'Navigation & Shells', href: '/docs/components/navigation' },
			{ label: 'Data Display', href: '/docs/components/data-display' },
			{ label: 'Overlays & Feedback', href: '/docs/components/overlays' },
			{ label: 'Media & Layout', href: '/docs/components/media-layout' },
			{ label: 'Developer Tools', href: '/docs/components/dev-tools', badge: 'dev' }
		]
	},
	{
		title: 'Resources',
		items: [
			{ label: 'Page Examples', href: '/docs/examples' },
			{ label: 'Changelog', href: '/docs/changelog' }
		]
	}
];

export const flatNavItems: NavItem[] = navGroups.flatMap((group) => group.items);

export const docsPages: Record<string, DocsPageSpec> = {
	philosophy: {
		slug: 'philosophy',
		title: 'Philosophy',
		group: 'Getting Started',
		status: 'Outline',
		lead: 'Why Switchback UI exists, how it draws from Bootstrap, PrimeVue, Tailwind, and Vuetify, and where it fits in the Svelte 5 ecosystem.',
		sections: [
			{
				id: 'svelte-5-native',
				heading: 'Purpose-built for Svelte 5+',
				summary:
					'Switchback UI is authored exclusively with Svelte 5 runes, snippets, and TypeScript—no legacy Svelte 4 wrappers and no SvelteKit dependency in library code.',
				bullets: [
					'Uses $props, $state, $derived, $effect, $bindable, and Snippets throughout.',
					'Works in any Svelte 5 app (Vite, SvelteKit, Astro, etc.).',
					'Ships a top-level llms.txt and typed APIs for agent-friendly discovery.'
				]
			},
			{
				id: 'ecosystem-gap',
				heading: 'Bridging the Svelte ecosystem gap',
				summary:
					'Most Svelte 5 libraries either require Tailwind CSS or are headless. Switchback UI provides a Sass/CSS-native, batteries-included full-app library.',
				bullets: [
					'Bootstrap-inspired entry point and familiar structure—not a fork.',
					'PrimeVue-inspired data-aware inputs and full-app components.',
					'Minimal runtime dependencies; optional heavy peers isolated to dedicated subpaths.'
				]
			},
			{
				id: 'free-forever',
				heading: '100% free & focused scope',
				summary:
					'Every component is free forever with no paywalled "Pro" tier, while keeping scope tight by excluding domain widgets like Maps and Charts.',
				bullets: [
					'Single unscoped npm package: switchback-ui.',
					'Pre-1.0 releases (0.0.x / 0.x) iterate cleanly toward a stable 1.0.0 API.',
					'WCAG 2.2 accessibility strictly enforced across light and dark modes.'
				]
			}
		]
	},
	installation: {
		slug: 'installation',
		title: 'Installation',
		group: 'Getting Started',
		status: 'Outline',
		lead: 'Install switchback-ui, connect the optional Vite plugin, and import the base styles or Sass entry points.',
		sections: [
			{
				id: 'package-install',
				heading: 'Install the package',
				summary: 'Planned package installation and subpath exports overview.',
				bullets: [
					'Core package: npm install switchback-ui',
					'Subpath exports: switchback-ui/vite, switchback-ui/scss, switchback-ui/dev, switchback-ui/rich-text',
					'Peer dependency: svelte ^5.0.0 (no SvelteKit required)'
				]
			},
			{
				id: 'styles-setup',
				heading: 'Base styles & Sass',
				summary:
					'Start from compiled CSS or customize tokens via modern Sass @use/@forward without legacy @import deprecations.',
				bullets: [
					'CSS reset/reboot with opinionated semantic typography out of the box.',
					'System font stack by default (zero extra font bloat).',
					'Tree-shakeable component and utility imports.'
				]
			}
		]
	},
	configuration: {
		slug: 'configuration',
		title: 'Configuration',
		group: 'Getting Started',
		status: 'Outline',
		lead: 'Type-safe Vite plugin configuration for theme variants, auto-imports, locale/RTL settings, and global default props.',
		sections: [
			{
				id: 'vite-plugin',
				heading: 'Vite plugin options',
				summary:
					'Centralize theme customization and generated TypeScript declarations in vite.config.ts.',
				bullets: [
					'Extend, replace, or exclude contextual colors, breakpoints, spacers, and grid columns.',
					'Auto-generated TypeScript augmentation keeps variant props strongly typed.',
					'Configurable CSS custom property prefix (defaults to --s-*).'
				]
			},
			{
				id: 'auto-imports',
				heading: 'Opt-in component auto-importing',
				summary:
					'Optionally auto-import Switchback UI components (default S* prefix, e.g. SButton) plus a consumer globalDir while keeping tree-shaking intact.',
				bullets: [
					'Disabled by default—explicit imports always work.',
					'Customizable prefix to prevent naming collisions.',
					'Optional globalDir for app-local shared components.'
				]
			},
			{
				id: 'locale-defaults',
				heading: 'Locale, RTL & default component props',
				summary:
					'Set en-US or any BCP 47 locale once so NumberInput and temporal inputs stay consistent across the app.',
				bullets: [
					'Defaults to LTR and en-US with CSS logical properties throughout.',
					'Global opt-in default props for components and compound sub-parts.',
					'Configurable icon-set adapter (zero runtime icon API fetches).'
				]
			}
		]
	},
	'migrating-from-bootstrap': {
		slug: 'migrating-from-bootstrap',
		title: 'Migrating from Bootstrap',
		group: 'Getting Started',
		status: 'Outline',
		lead: 'Key naming, styling, and component differences when moving from Bootstrap 5/6 to Switchback UI.',
		sections: [
			{
				id: 'semantic-renames',
				heading: 'Semantic & utility changes',
				summary:
					'Familiar mental model with cleaner names aligned to modern web standards and Bootstrap 6 ideas.',
				bullets: [
					'primary -> brand; danger stays danger alongside warning.',
					'text-bg-* -> bg-* paired with fg-contrast-* (keeping text-* strictly for typography).',
					'shadow-* -> Material-inspired elevation utilities.',
					'Custom box-shadow focus rings -> native CSS outline.'
				]
			},
			{
				id: 'component-mapping',
				heading: 'Component mappings',
				summary: 'Where Bootstrap components map directly or upgrade to native web primitives.',
				bullets: [
					'Modal -> Dialog (built on native <dialog>).',
					'Offcanvas -> Drawer.',
					'Input groups -> Form adornments (in-input icons, labels, and actions).',
					'Floating labels -> intentionally excluded in favor of permanent external labels.'
				]
			}
		]
	},
	theming: {
		slug: 'theming',
		title: 'Theming & Color Modes',
		group: 'Foundations',
		status: 'In Design',
		lead: 'First-class light/dark color modes, 6 WCAG AA semantic roles, a flipping surface-0..900 scale, and automatic contrast.',
		sections: [
			{
				id: 'semantic-palette',
				heading: 'Semantic color roles',
				summary:
					'All six base roles meet >= 4.5:1 WCAG AA contrast against white, paired with 100-900 shade scales.',
				bullets: [
					'Core set: brand (#22193e), accent (#da3c10), success (#237c13), info (#0e66aa), warning (#a3630a), danger (#ac0c1c).',
					'Extended general-purpose palette available for charts and data visualization.',
					'Open investigation: whether brand/contextual 100-900 scales shift slightly in dark mode.'
				]
			},
			{
				id: 'surface-scale',
				heading: 'Surface scale & dark mode',
				summary:
					'A semantic surface scale (surface-0 through surface-900) that flips cleanly between light and dark themes.',
				bullets: [
					'surface-0 represents the default canvas; surface-900 represents primary text.',
					'Backed by a reactive Svelte 5 theme store (light / dark / system + localStorage + OS sync).',
					'Paired with the ThemeSwitch component (toggle, icon-button, or custom snippet).'
				]
			},
			{
				id: 'interactive-theme-builder',
				heading: 'Interactive Theme Builder (Planned)',
				summary:
					'A live customization playground where developers can tweak brand, accent, contextual colors, and surface tinting with real-time WCAG contrast checks and copy-ready output.',
				bullets: [
					'Live color pickers and hex inputs with automatic --s-*-on contrasting text calculation and WCAG AA/AAA indicators.',
					'Switch between Light/Dark mode and Tinted vs. Neutral surface scales while previewing live components.',
					'One-click export for CSS custom properties, Sass overrides, or Vite plugin theme config.'
				]
			}
		]
	},
	layout: {
		slug: 'layout',
		title: 'Layout & Grid',
		group: 'Foundations',
		status: 'Outline',
		lead: 'Bootstrap 6-inspired responsive grid, Container/Row/Col/Stack components, and compact desktop-to-mobile density.',
		sections: [
			{
				id: 'grid-system',
				heading: 'Container, Row, Col & Stack',
				summary: 'Combine responsive layout classes with ergonomic Svelte 5 layout components.',
				bullets: [
					'Container supports maxBreakpoint / container-max-* width capping.',
					'Row and Col wrap responsive gutters and column spans.',
					'Stack provides a dedicated vertical/horizontal flex stack with a built-in default gap.'
				]
			},
			{
				id: 'density-breakpoints',
				heading: 'Density & configurable breakpoints',
				summary:
					'PrimeVue-inspired compact density on desktop with comfortable touch targets on mobile.',
				bullets: [
					'Breakpoints and spacers are configurable via the Vite plugin.',
					'CSS logical properties support LTR and RTL layouts consistently.'
				]
			}
		]
	},
	utilities: {
		slug: 'utilities',
		title: 'Utilities & Elevation',
		group: 'Foundations',
		status: 'Outline',
		lead: 'Focused utility classes and helpers alongside real interactive components—plus Material-inspired elevation.',
		sections: [
			{
				id: 'color-helpers',
				heading: 'Foreground, background & helpers',
				summary: 'Adopt clean separation between color utilities and typography utilities.',
				bullets: [
					'fg-*, bg-*, and fg-contrast-* for accessible color pairing.',
					'Position, stretched link, line-clamping text truncation, vertical rule, and visually-hidden helpers.',
					'Unused CSS pruning / modular Sass imports to keep bundles lean.'
				]
			},
			{
				id: 'elevation',
				heading: 'Elevation over basic shadows',
				summary:
					'Use elevation levels that combine light-mode shadow depth with dark-mode surface lifting.',
				bullets: [
					'Replaces Bootstrap shadow-* utilities.',
					'Pairs naturally with surface-0..surface-200 layers in dark mode.'
				]
			}
		]
	},
	accessibility: {
		slug: 'accessibility',
		title: 'Accessibility (WCAG 2.2)',
		group: 'Foundations',
		status: 'Outline',
		lead: 'Accessibility is a non-negotiable engineering guardrail enforced across tokens, components, keyboard flows, and tests.',
		sections: [
			{
				id: 'native-semantics',
				heading: 'Web-platform first semantics',
				summary: 'Lean on native HTML elements and native browser behavior before adding ARIA.',
				bullets: [
					'Native <dialog> for Dialog, <input type="checkbox" role="switch"> for Switch.',
					'Native CSS outline for focus indicators with strong contrast in both themes.',
					'Required accessible label prop on IconButton enforced in TypeScript.'
				]
			},
			{
				id: 'forms-and-motion',
				heading: 'Forms, contrast & keyboard navigation',
				summary: 'Baked-in usability guardrails grounded in WCAG 2.2 and NN/g UX research.',
				bullets: [
					'Permanent external labels only (no floating labels); auto-wired $props.id() and aria-describedby hints.',
					'Validation errors appear after first submit and focus the first invalid field.',
					'Full keyboard reordering + aria-live announcements for SortableCards.'
				]
			}
		]
	},
	examples: {
		slug: 'examples',
		title: 'Page Examples',
		group: 'Resources',
		status: 'Outline',
		lead: 'Full-page application layouts demonstrating how Switchback UI components compose together in real apps.',
		sections: [
			{
				id: 'planned-templates',
				heading: 'Planned reference layouts',
				summary: 'Live reference pages using real Switchback UI components (no paid templates).',
				bullets: [
					'App Shell Dashboard (AppNav + Navbar + DataTable + Toaster).',
					'Documentation Shell (SideNav + 3-column layout + On-this-page TOC).',
					'Settings & Complex Forms (Form + validation + specialized inputs).'
				]
			}
		]
	},
	changelog: {
		slug: 'changelog',
		title: 'Changelog',
		group: 'Resources',
		status: 'Outline',
		lead: 'Release history synced directly with GitHub Releases.',
		sections: [
			{
				id: 'v0-0-1',
				heading: '0.0.1 (In Progress — Experimental)',
				summary: 'Initial project foundation, design system tokens, and webpage outline.',
				bullets: [
					'Established core Switchback UI palette, surface scale, and WCAG 2.2 guardrails.',
					'Scaffolded Svelte 5 + SvelteKit 3 library workspace and vanilla CSS docs outline.',
					'Scoped MVP vs. Post-MVP component roadmap in GitHub Projects.'
				]
			}
		]
	}
};

export const componentCategories: ComponentCategory[] = [
	{
		slug: 'buttons',
		title: 'Buttons & Actions',
		lead: 'Accessible action triggers with width-preserving loading states, height parity, and semantic/surface variants.',
		components: [
			{
				name: 'Button',
				phase: 'MVP',
				summary:
					'Text button with iconLeft/iconRight, width-preserving loading overlay, polymorphic href, and semantic/outline/ghost/surface variants.'
			},
			{
				name: 'IconButton',
				phase: 'MVP',
				summary:
					'Dedicated icon-only button enforcing a required accessible label in TypeScript, 1:1 height parity with Button, defaulting to ghost.'
			},
			{
				name: 'SegmentedControl',
				phase: 'MVP',
				summary: 'Single-select radio semantics rendered as a compact segmented control.'
			},
			{
				name: 'Dropdown',
				phase: 'MVP',
				summary:
					'Trigger buttons or nav links opening menus with custom headers, dividers, active states, and end alignment.'
			},
			{
				name: 'ButtonGroup',
				phase: 'Under Review',
				summary: 'Grouped button bar—evaluating overlap with SegmentedControl and Pagination.'
			},
			{
				name: 'CloseButton',
				phase: 'Under Review',
				summary: 'Standardized dismiss button—evaluating whether IconButton already covers it.'
			}
		]
	},
	{
		slug: 'forms',
		title: 'Form Controls',
		lead: 'Data-aware, locale-unified inputs with built-in labels, hints, required indicators, and submit-first validation.',
		components: [
			{
				name: 'Form',
				phase: 'MVP',
				summary:
					'Coordinates submission, Vuetify-style rules validators, optional Standard Schema (Zod/Valibot), and first-invalid-field focus.'
			},
			{
				name: 'TextField',
				phase: 'MVP',
				summary:
					'Core text input (text, email, tel, url) with built-in label, hint, hideLabel, form adornments, and optional input masking.'
			},
			{
				name: 'Textarea',
				phase: 'MVP',
				summary: 'Multi-line text input sharing the Form field contract and adornments.'
			},
			{
				name: 'PasswordInput',
				phase: 'MVP',
				summary: 'Dedicated password field with built-in accessible show/hide toggle.'
			},
			{
				name: 'SearchInput',
				phase: 'MVP',
				summary: 'Dedicated search input with clear action and compact hideLabel support.'
			},
			{
				name: 'Checkbox & CheckboxGroup',
				phase: 'MVP',
				summary: 'Boolean standalone Checkbox plus array-bound CheckboxGroup with fieldset/legend.'
			},
			{
				name: 'Radio & RadioGroup',
				phase: 'MVP',
				summary: 'Individual Radio and coordinated RadioGroup managing shared name and selection.'
			},
			{
				name: 'Switch',
				phase: 'MVP',
				summary:
					'Styled native <input type="checkbox" role="switch"> keeping native keyboard/form semantics.'
			},
			{
				name: 'Select & Combobox',
				phase: 'MVP',
				summary:
					'Searchable single/multi-select with dropdown search input, dismissible chips, item creation, TreeSelect, and virtualization.'
			},
			{
				name: 'NumberInput',
				phase: 'MVP',
				summary:
					'Locale-aware numeric input supporting currency, percentage, and fixed/dynamic decimal precision.'
			},
			{
				name: 'Date / DateTime / Time / Month / Year Inputs',
				phase: 'MVP',
				summary:
					'Five typed temporal components sharing one internal engine for cross-browser consistency and Vite locale support.'
			},
			{
				name: 'ColorInput',
				phase: 'Post-MVP',
				summary:
					'Two-section picker (predefined swatches + custom HSL slider outputting hex) with progressive EyeDropper API support.'
			},
			{
				name: 'Dropzone',
				phase: 'Post-MVP',
				summary: 'Accessible drag-and-drop and click-to-browse file upload zone.'
			},
			{
				name: 'Range / Slider',
				phase: 'Post-MVP',
				summary: 'Native range baseline with optional dual-thumb enhancement.'
			},
			{
				name: 'RichTextEditor & SafeHtml',
				phase: 'Post-MVP',
				summary:
					'Tiptap-backed editor isolated on switchback-ui/rich-text, paired with lightweight allowlist-sanitized SafeHtml.'
			}
		]
	},
	{
		slug: 'navigation',
		title: 'Navigation & Shells',
		lead: 'Responsive application shells, sticky sidebars, breadcrumbs, tabs, and steppers.',
		components: [
			{
				name: 'AppNav',
				phase: 'MVP',
				summary:
					'Responsive app shell: mobile bottom bar (< lg), desktop icon rail (lg+), and expandable sidebar (xl+).'
			},
			{
				name: 'SideNav',
				phase: 'MVP',
				summary:
					'Sticky independently scrolling desktop sidebar paired with a mobile drawer, toolbar, and header actions.'
			},
			{
				name: 'Navbar',
				phase: 'MVP',
				summary:
					'Responsive top bar with brand, toggler, nav links, dropdowns, and right-aligned actions.'
			},
			{
				name: 'Nav',
				phase: 'MVP',
				summary:
					'Flexible navigation list primitive for horizontal bars, pills, and vertical menus.'
			},
			{
				name: 'Breadcrumb',
				phase: 'MVP',
				summary: 'Accessible hierarchical path indicator with aria-current="page".'
			},
			{
				name: 'Tab',
				phase: 'MVP',
				summary: 'Accessible tablist and panels with arrow-key navigation.'
			},
			{
				name: 'Stepper',
				phase: 'Post-MVP',
				summary: 'Multi-step progress and workflow navigation.'
			},
			{
				name: 'ThemeSwitch',
				phase: 'MVP',
				summary:
					'Light/dark/system mode toggle supporting switch, icon-button, and custom snippet modes.'
			},
			{
				name: 'Pagination',
				phase: 'Under Review',
				summary: 'Page navigation controls—also shared by DataTable.'
			},
			{
				name: 'Scrollspy & NavOverflow',
				phase: 'Under Review',
				summary: 'Evaluating scroll-linked active navigation and responsive overflow collapsing.'
			}
		]
	},
	{
		slug: 'data-display',
		title: 'Data Display',
		lead: 'Structured grids, hierarchical trees, reorderable cards, and lightweight visual indicators.',
		components: [
			{
				name: 'Table',
				phase: 'MVP',
				summary:
					'Lightweight styled HTML table for simple/unstructured tabular content without data-grid overhead.'
			},
			{
				name: 'DataTable',
				phase: 'MVP',
				summary:
					'In-house typed grid with custom cell snippets, sorting, global search, pagination & virtualization, sticky headers, checkbox selection, and expandable rows.'
			},
			{
				name: 'TreeView',
				phase: 'MVP',
				summary: 'Standalone accessible hierarchical tree, also reusable inside Select/Combobox.'
			},
			{
				name: 'Card',
				phase: 'MVP',
				summary: 'Flexible surface container with header, body, media, and footer slots.'
			},
			{
				name: 'Accordion',
				phase: 'MVP',
				summary: 'Accessible disclosure panels with single or multi-expand behavior.'
			},
			{
				name: 'ListGroup',
				phase: 'MVP',
				summary: 'Structured vertical list for items, links, and actions.'
			},
			{
				name: 'Badge & Chip',
				phase: 'MVP',
				summary:
					'Compact status indicators and dismissible/interactive chips (clarifying exact API & styling divergence).'
			},
			{
				name: 'SortableCards',
				phase: 'Post-MVP',
				summary:
					'In-house drag-and-drop reorderable list/cards with full keyboard reordering and aria-live announcements.'
			},
			{
				name: 'Placeholder (Skeleton)',
				phase: 'Under Review',
				summary: 'Loading skeleton primitives—needs design review.'
			}
		]
	},
	{
		slug: 'overlays',
		title: 'Overlays & Feedback',
		lead: 'Native dialogs, drawers, floating popovers/tooltips, alerts, progress indicators, and imperative toasts.',
		components: [
			{
				name: 'Dialog',
				phase: 'MVP',
				summary:
					'Built on native <dialog> with focus management, backdrop handling, and compound sub-parts.'
			},
			{
				name: 'Drawer',
				phase: 'MVP',
				summary: 'Edge-anchored slide-over panel for navigation, filters, and detail views.'
			},
			{
				name: 'Toast & Toaster',
				phase: 'MVP',
				summary:
					'Declarative Toast paired with a <Toaster> container and imperative Svelte 5 reactive store (.success, .warning, .danger, .info).'
			},
			{
				name: 'Alert',
				phase: 'MVP',
				summary: 'Contextual inline feedback banners across all semantic color roles.'
			},
			{
				name: 'Popover',
				phase: 'MVP',
				summary: 'In-house positioned floating panel (avoiding heavy runtime positioning deps).'
			},
			{
				name: 'Tooltip',
				phase: 'MVP',
				summary: 'Accessible hover/focus micro-labels for truncated or icon-only controls.'
			},
			{
				name: 'Spinner & Progress',
				phase: 'MVP',
				summary:
					'Indeterminate spinners and determinate progress bars with accessible status roles.'
			},
			{
				name: 'Collapse',
				phase: 'Under Review',
				summary: 'Animated disclosure wrapper—evaluating overlap with Accordion and native details.'
			}
		]
	},
	{
		slug: 'media-layout',
		title: 'Media & Layout',
		lead: 'Bootstrap 6-style layout components plus media primitives with build-time image optimization exploration.',
		components: [
			{
				name: 'Container, Row, Col',
				phase: 'MVP',
				summary: 'Responsive grid components including Container maxBreakpoint capping.'
			},
			{
				name: 'Stack',
				phase: 'MVP',
				summary: 'Vertical or horizontal flex layout component with a sensible default gap.'
			},
			{
				name: 'Avatar & AvatarGroup',
				phase: 'MVP',
				summary: 'User avatars with initials/image fallback and stacked AvatarGroup overflow.'
			},
			{
				name: 'AspectRatio',
				phase: 'MVP',
				summary: 'Responsive container preserving media aspect ratios without layout shift.'
			},
			{
				name: 'Image',
				phase: 'Post-MVP',
				summary:
					'Zero-CLS image component exploring Vite build-time resizing and format optimization.'
			},
			{
				name: 'Carousel',
				phase: 'Under Review',
				summary:
					'Under consideration—evaluating real-world need and WCAG 2.2 motion/control requirements.'
			}
		]
	},
	{
		slug: 'dev-tools',
		title: 'Developer Tools',
		lead: 'Optional dev-only helpers isolated on switchback-ui/dev so production bundles remain completely unaffected.',
		subpath: 'switchback-ui/dev',
		components: [
			{
				name: 'DevToolbar',
				phase: 'Post-MVP',
				summary:
					'Dev-only bar defaulting to import.meta.env.DEV (with isShown override) coordinating --dev-toolbar-offset with sticky nav shells.'
			},
			{
				name: 'DevMqHelper',
				phase: 'Post-MVP',
				summary: 'Floating active breakpoint indicator for responsive layout QA.'
			},
			{
				name: 'DevNote',
				phase: 'Post-MVP',
				summary: 'Inline developer callout notes visible only in dev environments.'
			},
			{
				name: 'Debug',
				phase: 'Post-MVP',
				summary: 'Shiki-highlighted JSON state inspector (optional peer isolated to dev subpath).'
			}
		]
	}
];

export const componentCategoriesBySlug: Record<string, ComponentCategory> = Object.fromEntries(
	componentCategories.map((category) => [category.slug, category])
);

export function getPager(currentPath: string): { prev: NavItem | null; next: NavItem | null } {
	const index = flatNavItems.findIndex((item) => item.href === currentPath);
	if (index === -1) return { prev: null, next: null };
	return {
		prev: index > 0 ? flatNavItems[index - 1] : null,
		next: index < flatNavItems.length - 1 ? flatNavItems[index + 1] : null
	};
}
