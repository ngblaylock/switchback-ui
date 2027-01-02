import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { IconData, IconName } from './icon.js';

/**
 * Async syntax highlighter function used by `<Debug>` when optional peer `shiki` is enabled.
 *
 * Security note: the returned string is rendered via `{@html ...}` — custom highlighters must
 * return trusted, HTML-escaped markup.
 */
export type DebugHighlighter = (code: string, theme?: string) => Promise<string | null>;

/** Viewport placement (or `'inline'`) for `<DevMqHelper>`. */
export type DevMqHelperPosition =
  | 'bottom'
  | 'bottom-end'
  | 'bottom-start'
  | 'end'
  | 'inline'
  | 'start'
  | 'top'
  | 'top-end'
  | 'top-start';

export interface DebugProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'title'> {
  /** Render outside development builds too (e.g. staging or docs; always visible in dev). */
  alwaysShow?: boolean;
  /** Additional CSS classes merged after `.dev-debug`. */
  class?: ClassValue;
  /** Value to inspect and format as JSON. */
  data: unknown;
  /** Optional custom syntax highlighter function overriding the registered `shiki` loader. */
  highlighter?: DebugHighlighter;
  /** Leading icon inside the header bar (defaults to `'bug'`), or `false` to hide it. */
  icon?: IconName | IconData | false;
  /** Maximum block-size of the scrollable JSON preview (defaults to `'300px'`). */
  maxHeight?: string;
  /** Bindable reference to the root `<div>` element. */
  ref?: HTMLDivElement | null;
  /**
   * Optional Shiki theme override when optional peer `shiki` is installed.
   * When using `switchback-ui/vite`, the requested theme must be preloaded via
   * `devTools.lightShikiTheme` / `devTools.darkShikiTheme` (defaults to `github-light` / `material-theme`).
   */
  shikiTheme?: string;
  /** Header label shown in the top-start of the card (defaults to `'Debug'`). */
  title?: string;
}

export interface DevMqHelperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
  /** Render outside development builds too (e.g. staging or docs; always visible in dev). */
  alwaysShow?: boolean;
  /** Additional CSS classes merged after `.dev-mq-helper`. */
  class?: ClassValue;
  /** Viewport edge/corner placement, or `'inline'` for flow layout (defaults to `'inline'`). */
  position?: DevMqHelperPosition;
  /** Bindable reference to the root `<div>` element. */
  ref?: HTMLDivElement | null;
}

export interface DevNoteProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'title'
> {
  /** Render outside development builds too (e.g. staging or docs; always visible in dev). */
  alwaysShow?: boolean;
  /** Note body content. */
  children?: Snippet;
  /** Additional CSS classes merged after `.dev-note`. */
  class?: ClassValue;
  /** Leading icon inside the header bar (defaults to `'tools'`), or `false` to hide it. */
  icon?: IconName | IconData | false;
  /** Bindable reference to the root `<div>` element. */
  ref?: HTMLDivElement | null;
  /** Header label shown at the top of the callout (defaults to `'Dev Note'`). */
  title?: string;
}

export interface DevToolbarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'title'
> {
  /** Render outside development builds too (e.g. staging or docs; always visible in dev). */
  alwaysShow?: boolean;
  /** Action links, buttons, or custom controls rendered at the end of the toolbar. */
  children?: Snippet;
  /** Additional CSS classes merged after the toolbar container classes. */
  class?: ClassValue;
  /** Collapse the toolbar into a slim strip until hovered or focused (defaults to `true`). */
  collapsible?: boolean;
  /** Value written to `--s-dev-toolbar-offset` on `:root` while visible, or `false` to skip. */
  offset?: string | false;
  /** Bindable reference to the root toolbar wrapper `<div>`. */
  ref?: HTMLDivElement | null;
  /** Stick the toolbar to the top edge of the viewport (defaults to `true`). */
  sticky?: boolean;
  /** Toolbar label or custom snippet at the start of the bar (defaults to `'Development'`). */
  title?: string | Snippet;
  /** Optional `z-index` override when sticky or layered above app chrome. */
  zIndex?: number;
}
