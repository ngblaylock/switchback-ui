export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface ComponentEntry {
  name: string;
  slug: string;
  group: string;
  subpath?: string;
  aliases?: string[];
  summary: string;
}

export interface ComponentGroup {
  title: string;
  items: ComponentEntry[];
}

export const semanticColors = [
  { role: 'brand', token: '--s-brand', hex: '#382454', contrast: '13.56:1' },
  { role: 'accent', token: '--s-accent', hex: '#da3c10', contrast: '4.53:1' },
  { role: 'success', token: '--s-success', hex: '#237c13', contrast: '5.30:1' },
  { role: 'info', token: '--s-info', hex: '#0e66aa', contrast: '6.00:1' },
  { role: 'warning', token: '--s-warning', hex: '#a3630a', contrast: '4.83:1' },
  { role: 'danger', token: '--s-danger', hex: '#ac0c1c', contrast: '7.44:1' }
] as const;

export const topDocGroups: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Philosophy', href: '/docs/philosophy' },
      { label: 'Installation', href: '/docs/installation' },
      { label: 'Configuration', href: '/docs/configuration' }
    ]
  },
  {
    title: 'Foundations',
    items: [
      { label: 'Accessibility (WCAG 2.2)', href: '/docs/accessibility' },
      { label: 'Colors & Themes', href: '/docs/theming' },
      { label: 'Layout & Grid', href: '/docs/layout' },
      { label: 'Typography', href: '/docs/typography' }
    ]
  },
  {
    title: 'Utilities',
    items: [
      { label: 'Overview', href: '/docs/utilities' },
      { label: 'Borders & Opacity', href: '/docs/utilities/borders' },
      { label: 'Colors & Surface', href: '/docs/utilities/colors' },
      { label: 'Grid', href: '/docs/utilities/grid' },
      { label: 'Helpers', href: '/docs/utilities/helpers' },
      { label: 'Interaction & Motion', href: '/docs/utilities/interactions' },
      { label: 'Layout & Flex', href: '/docs/utilities/layout' },
      { label: 'Sizing & Position', href: '/docs/utilities/sizing-position' },
      { label: 'Spacing & Effects', href: '/docs/utilities/spacing' },
      { label: 'Typography', href: '/docs/utilities/typography' }
    ]
  }
];

export const bottomDocGroups: NavGroup[] = [
  {
    title: 'Resources',
    items: [
      { label: 'Changelog', href: '/docs/changelog' },
      { label: 'Page Examples', href: '/docs/examples' }
    ]
  }
];

export const componentGroups: ComponentGroup[] = [
  {
    title: 'Buttons & Actions',
    items: [
      {
        name: 'Button',
        slug: 'button',
        group: 'Buttons & Actions',
        summary:
          'Solid, outline, and ghost action button with text-input height parity, direct-child icon support, width-preserving loading overlay, polymorphic href, and surface/inverse/semantic colors.'
      },
      {
        name: 'Dropdown',
        slug: 'dropdown',
        group: 'Buttons & Actions',
        summary:
          'Trigger buttons or nav links opening menus with custom headers, dividers, active states, end alignment, and keyboard navigation.'
      },
      {
        name: 'IconButton',
        slug: 'icon-button',
        group: 'Buttons & Actions',
        summary:
          'Dedicated 1:1 icon-only button enforcing a required accessible label in TypeScript, strict height parity with Button and text inputs, and solid/outline/ghost variants.'
      }
    ]
  },
  {
    title: 'Data Display',
    items: [
      {
        name: 'Accordion',
        slug: 'accordion',
        group: 'Data Display',
        aliases: ['Disclosure', 'Collapse', 'FAQ', 'Expander'],
        summary:
          'Flush-by-default accessible disclosure panels (Accordion, Item, Trigger, Panel) supporting multi-open or single-open mode, customizable rotating or swapping icons, and keyboard navigation.'
      },
      {
        name: 'Badge',
        slug: 'badge',
        group: 'Data Display',
        summary:
          'Compact read-only status, label, count, and dot indicator across solid, subtle, and outline variants.'
      },
      {
        name: 'Card',
        slug: 'card',
        group: 'Data Display',
        aliases: ['CardHeader', 'CardBody', 'CardFooter', 'CardMedia'],
        summary:
          'Compound surface container (Card, Card.Header, Card.Body, Card.Footer, Card.Media) with solid and subtle variants, orthogonal colors, elevation tiers, and link/stretched-link support.'
      },
      {
        name: 'Chip',
        slug: 'chip',
        group: 'Data Display',
        aliases: ['Tag', 'Pill', 'Filter Chip'],
        summary:
          'Interactive, selectable, linkable, and dismissible pill tag across solid, subtle, and outline variants with orthogonal colors and WCAG-safe sibling action/dismiss controls.'
      },
      {
        name: 'DataTable',
        slug: 'data-table',
        group: 'Data Display',
        summary:
          'In-house typed grid with custom cell snippets, sorting, global search, pagination & virtualization, sticky headers, checkbox selection, expandable rows, state persistence, and inline editing.'
      },
      {
        name: 'ListGroup',
        slug: 'list-group',
        group: 'Data Display',
        aliases: ['List', 'ListBox', 'Menu List'],
        summary:
          'Compound list container (ListGroup, ListGroup.Item, ListGroup.Header, ListGroup.Divider) for static items, links, actions, descriptions, and embedded menus.'
      },
      {
        name: 'SafeHtml',
        slug: 'safe-html',
        group: 'Data Display',
        summary:
          'Lightweight allowlist-sanitized HTML & TipTap JSON renderer without bundling Tiptap.'
      },
      {
        name: 'SortableCards',
        slug: 'sortable-cards',
        group: 'Data Display',
        summary:
          'In-house drag-and-drop reorderable list/cards with full keyboard reordering and aria-live announcements.'
      },
      {
        name: 'Table',
        slug: 'table',
        group: 'Data Display',
        aliases: ['HTML Table', 'Static Table', 'Responsive Table'],
        summary:
          'Lightweight, responsive-by-default styled HTML table with density tiers, striping, hover, sticky headers, orthogonal colors, and Card composition — ready as the foundation for DataTable.'
      },
      {
        name: 'TreeView',
        slug: 'tree-view',
        group: 'Data Display',
        summary:
          'Standalone accessible hierarchical tree (ARIA treeview keyboard pattern), also reusable inside Select.'
      }
    ]
  },
  {
    title: 'Developer Tools',
    items: [
      {
        name: 'Debug',
        slug: 'debug',
        group: 'Developer Tools',
        summary:
          'Dev-only JSON state inspector rendering plain monospace text by default and progressively enhancing with optional peer shiki when installed (hidden outside dev unless alwaysShow is set).'
      },
      {
        name: 'DevMqHelper',
        slug: 'dev-mq-helper',
        group: 'Developer Tools',
        summary:
          'Dev-only active breakpoint pill synced to Switchback Sass breakpoints (hidden outside dev unless alwaysShow is set).'
      },
      {
        name: 'DevNote',
        slug: 'dev-note',
        group: 'Developer Tools',
        summary:
          'Inline dev-only callout card with customizable title and icon (hidden outside dev unless alwaysShow is set).'
      },
      {
        name: 'DevToolbar',
        slug: 'dev-toolbar',
        group: 'Developer Tools',
        summary:
          'Dev-only collapsible sticky bar coordinating --s-dev-toolbar-offset with custom child actions (hidden outside dev unless alwaysShow is set).'
      }
    ]
  },
  {
    title: 'Form Controls',
    items: [
      {
        name: 'Checkbox',
        slug: 'checkbox',
        group: 'Form Controls',
        summary: 'Standalone boolean checkbox with indeterminate state and WCAG 2.2 touch targets.'
      },
      {
        name: 'CheckboxGroup',
        slug: 'checkbox-group',
        group: 'Form Controls',
        summary: 'Array-bound checkbox group built on Checkbox with fieldset and legend semantics.'
      },
      {
        name: 'ColorInput',
        slug: 'color-input',
        group: 'Form Controls',
        summary:
          'Two-section picker (predefined swatches + custom HSL slider outputting hex) with progressive EyeDropper API support.'
      },
      {
        name: 'DateInput',
        slug: 'date-input',
        group: 'Form Controls',
        summary: 'Cross-browser date input built on Switchback UI’s shared temporal engine.'
      },
      {
        name: 'DateTimeInput',
        slug: 'date-time-input',
        group: 'Form Controls',
        summary: 'Cross-browser date and time input on the shared temporal engine.'
      },
      {
        name: 'Dropzone',
        slug: 'dropzone',
        group: 'Form Controls',
        summary: 'Accessible drag-and-drop and click-to-browse file upload zone.'
      },
      {
        name: 'Form',
        slug: 'form',
        group: 'Form Controls',
        summary:
          'Coordinates submit-first validation timing, Vuetify-style rules validators, optional Standard Schema (Zod/Valibot), and first-invalid-field focus.'
      },
      {
        name: 'MonthInput',
        slug: 'month-input',
        group: 'Form Controls',
        summary: 'Cross-browser month picker (avoiding Firefox missing native type="month").'
      },
      {
        name: 'NumberInput',
        slug: 'number-input',
        group: 'Form Controls',
        summary:
          'Locale-aware numeric input supporting currency, percentage, and fixed or dynamic decimal precision.'
      },
      {
        name: 'PasswordInput',
        slug: 'password-input',
        group: 'Form Controls',
        summary: 'Dedicated password field with a built-in accessible show/hide visibility toggle.'
      },
      {
        name: 'Radio',
        slug: 'radio',
        group: 'Form Controls',
        summary: 'Individual radio button control.'
      },
      {
        name: 'RadioGroup',
        slug: 'radio-group',
        group: 'Form Controls',
        summary: 'Single-select radio group managing shared name, fieldset/legend, and value.'
      },
      {
        name: 'Range',
        slug: 'range',
        group: 'Form Controls',
        summary: 'Range slider built on native <input type="range"> with optional dual-thumb mode.'
      },
      {
        name: 'RichTextEditor',
        slug: 'rich-text-editor',
        group: 'Form Controls',
        subpath: 'switchback-ui/rich-text',
        summary: 'Tiptap-backed rich text editor isolated on an optional-peer subpath export.'
      },
      {
        name: 'SearchInput',
        slug: 'search-input',
        group: 'Form Controls',
        summary: 'Dedicated search field with clear action and compact hideLabel support.'
      },
      {
        name: 'SegmentedControl',
        slug: 'segmented-control',
        group: 'Form Controls',
        summary: 'Single-select radio semantics rendered as a compact segmented control.'
      },
      {
        name: 'Select',
        slug: 'select',
        group: 'Form Controls',
        summary:
          'Searchable single & multi-select / Combobox with dropdown search input, dismissible chips, item creation, TreeView integration, and virtualization.'
      },
      {
        name: 'Switch',
        slug: 'switch',
        group: 'Form Controls',
        summary:
          'Styled native <input type="checkbox" role="switch"> keeping native form and keyboard behavior.'
      },
      {
        name: 'Textarea',
        slug: 'textarea',
        group: 'Form Controls',
        summary: 'Multi-line text input sharing the Form field contract and form adornments.'
      },
      {
        name: 'TextField',
        slug: 'text-field',
        group: 'Form Controls',
        summary:
          'Core text input (text, email, tel, url) with built-in label, hint, hideLabel, required indicator, form adornments, and optional input masking.'
      },
      {
        name: 'TimeInput',
        slug: 'time-input',
        group: 'Form Controls',
        summary: 'Cross-browser time picker on the shared temporal engine.'
      },
      {
        name: 'YearInput',
        slug: 'year-input',
        group: 'Form Controls',
        summary: 'Dedicated year picker on the shared temporal engine.'
      }
    ]
  },
  {
    title: 'Layout & Grid',
    items: [
      {
        name: 'Container',
        slug: 'container',
        group: 'Layout & Grid',
        summary: 'Responsive max-width container with fluid breakpoints and optional cap modifiers.'
      },
      {
        name: 'Divider',
        slug: 'divider',
        group: 'Layout & Grid',
        aliases: ['hr', 'vr', 'Separator'],
        summary:
          'Horizontal (<hr>) and vertical separator with optional aligned labels, dashed/dotted variants, inset spacing, and automatic Vstack rhythm.'
      },
      {
        name: 'Grid',
        slug: 'grid',
        group: 'Layout & Grid',
        summary:
          'Container-query-powered CSS Grid layout primitive (planned MVP companion to Row & Col).'
      },
      {
        name: 'Rows & Columns',
        slug: 'rows-columns',
        group: 'Layout & Grid',
        aliases: ['Row', 'Col', 'Flex Grid', 'Grid'],
        summary:
          'Gap-powered 12-column Flexbox grid (Row + Col) with responsive column counts, spans, offsets, ordering, and unified gap controls.'
      },
      {
        name: 'Spacer',
        slug: 'spacer',
        group: 'Layout & Grid',
        aliases: ['Flex Fill', 'v-spacer'],
        summary:
          'Empty flex-fill primitive that expands to push sibling items apart inside Hstack, Vstack, and flex bars.'
      },
      {
        name: 'Stacks',
        slug: 'stack',
        group: 'Layout & Grid',
        aliases: ['Stack', 'Vstack', 'Hstack'],
        summary:
          'Vertical (Vstack) and horizontal (Hstack) flex layout primitives with a 2-spacer default gap, automatic wrapping, and nowrap / responsive gap controls.'
      }
    ]
  },
  {
    title: 'Media',
    items: [
      {
        name: 'AspectRatio',
        slug: 'aspect-ratio',
        group: 'Media',
        aliases: ['Ratio', 'Media Frame', '16:9', 'Responsive Embed'],
        summary:
          'Responsive container preserving media aspect ratios (1x1, 4x3, 16x9, 21x9, or custom) without layout shift.'
      },
      {
        name: 'Avatar & AvatarGroup',
        slug: 'avatar',
        group: 'Media',
        aliases: ['Avatar', 'AvatarGroup', 'Avatar Group', 'Profile Picture', 'Initials'],
        summary:
          'User avatars supporting images with fallback, initials, icons, sizes, shapes, orthogonal colors/variants, and overlapping avatar groups.'
      },
      {
        name: 'Icon',
        slug: 'icon',
        group: 'Media',
        aliases: ['Icons', 'Iconify', 'SVG'],
        summary:
          'Inline SVG icon with no layout shift, powered by Iconify sets, Vite build-time preloading, one-off prefix:name overrides, and built-in component chrome fallbacks.'
      },
      {
        name: 'Image',
        slug: 'image',
        group: 'Media',
        summary:
          'Image component with no layout shift, exploring Vite build-time resizing and format optimization.'
      }
    ]
  },
  {
    title: 'Navigation & Shells',
    items: [
      {
        name: 'AppNav',
        slug: 'app-nav',
        group: 'Navigation & Shells',
        summary:
          'Responsive app shell: mobile bottom bar (< lg), desktop icon rail (lg+), and expandable sidebar (xl+).'
      },
      {
        name: 'Breadcrumb',
        slug: 'breadcrumb',
        group: 'Navigation & Shells',
        aliases: ['Breadcrumbs', 'Trail', 'Path'],
        summary:
          'Accessible hierarchical breadcrumb trail (Breadcrumb, Breadcrumb.Item) with / default separator, single-line horizontal scroll with edge fade (opt-in wrap), and aria-current="page".'
      },
      {
        name: 'Nav',
        slug: 'nav',
        group: 'Navigation & Shells',
        summary:
          'Flexible navigation list primitive for horizontal bars, pills, and vertical menus.'
      },
      {
        name: 'Navbar',
        slug: 'navbar',
        group: 'Navigation & Shells',
        aliases: ['Topbar', 'Header', 'Navigation Bar', 'AppBar'],
        summary:
          'Responsive compound top bar (Navbar, Brand, Toggler, Collapse, Nav, Link, Text) with inline mobile collapse, orthogonal colors, sticky/fixed placement, and --s-navbar-offset coordination.'
      },
      {
        name: 'SideNav',
        slug: 'side-nav',
        group: 'Navigation & Shells',
        summary:
          'Sticky independently scrolling desktop sidebar paired with a mobile drawer, toolbar, and header actions.'
      },
      {
        name: 'Stepper',
        slug: 'stepper',
        group: 'Navigation & Shells',
        summary: 'Multi-step progress and workflow navigation component.'
      },
      {
        name: 'Tab',
        slug: 'tab',
        group: 'Navigation & Shells',
        summary: 'Accessible tablist and panels with WCAG 2.2 arrow-key navigation.'
      },
      {
        name: 'TableOfContents',
        slug: 'table-of-contents',
        group: 'Navigation & Shells',
        aliases: ['TOC', 'On This Page', 'Scrollspy'],
        summary:
          'In-page heading navigation with nested depth, IntersectionObserver scrollspy tracking, and aria-current="location" (built on a reusable Svelte 5 scrollspy attachment).'
      },
      {
        name: 'ThemeSwitcher',
        slug: 'theme-switcher',
        group: 'Navigation & Shells',
        aliases: ['Dark Mode', 'Color Mode', 'Theme Toggle', 'ThemeSwitch'],
        summary:
          'Flash-free theme control (cycle, segmented, and toggle modes) for light, dark, system, and custom themes with per-theme icons and a documented init script.'
      }
    ]
  },
  {
    title: 'Overlays & Feedback',
    items: [
      {
        name: 'Alert',
        slug: 'alert',
        group: 'Overlays & Feedback',
        summary: 'Contextual inline feedback banner across all semantic color roles.'
      },
      {
        name: 'Dialog',
        slug: 'dialog',
        group: 'Overlays & Feedback',
        summary:
          'Built on native <dialog> with focus management, Escape/backdrop handling, and compound sub-parts.'
      },
      {
        name: 'Drawer',
        slug: 'drawer',
        group: 'Overlays & Feedback',
        summary: 'Edge-anchored slide-over panel for navigation, filters, and detail views.'
      },
      {
        name: 'Popover',
        slug: 'popover',
        group: 'Overlays & Feedback',
        summary: 'In-house positioned floating panel (no Floating UI runtime dependency).'
      },
      {
        name: 'Progress',
        slug: 'progress',
        group: 'Overlays & Feedback',
        summary:
          'Determinate and indeterminate progress bar with proper progressbar ARIA attributes.'
      },
      {
        name: 'Spinner',
        slug: 'spinner',
        group: 'Overlays & Feedback',
        summary:
          'Indeterminate loading indicator (border and grow styles) with accessible status semantics.'
      },
      {
        name: 'Toast',
        slug: 'toast',
        group: 'Overlays & Feedback',
        summary:
          'Declarative Toast paired with a <Toaster> container and imperative Svelte 5 reactive store.'
      },
      {
        name: 'Tooltip',
        slug: 'tooltip',
        group: 'Overlays & Feedback',
        summary: 'Accessible hover/focus micro-label with WCAG 2.2 hoverable content support.'
      }
    ]
  }
];

export const allComponents: ComponentEntry[] = componentGroups.flatMap((group) => group.items);

export const componentsBySlug: Record<string, ComponentEntry> = Object.fromEntries(
  allComponents.map((item) => [item.slug, item])
);

export const flatNavItems: NavItem[] = [
  ...topDocGroups.flatMap((g) => g.items),
  { label: 'All Components', href: '/docs/components' },
  ...allComponents.map((c) => ({ label: c.name, href: `/docs/components/${c.slug}` })),
  ...bottomDocGroups.flatMap((g) => g.items)
];

export function getPager(currentPath: string): { prev: NavItem | null; next: NavItem | null } {
  const index = flatNavItems.findIndex((item) => item.href === currentPath);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? flatNavItems[index - 1] : null,
    next: index < flatNavItems.length - 1 ? flatNavItems[index + 1] : null
  };
}
