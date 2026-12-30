import type { DebugHighlighter } from '../../types/dev.js';

let registeredHighlighter: DebugHighlighter | null = null;

/**
 * Registers an async JSON syntax highlighter for `<Debug>` (called automatically by
 * `switchback-ui/vite` when optional peer `shiki` is installed, or manually in apps
 * not using the Vite plugin).
 */
export function registerDebugHighlighter(fn: DebugHighlighter | null): void {
  registeredHighlighter = fn;
}

/**
 * Highlights JSON using the provided or registered highlighter, failing silently to `null`
 * so `<Debug>` always falls back cleanly to plain monospace text.
 */
export async function highlightDebugJson(
  code: string,
  theme = 'material-theme',
  customHighlighter?: DebugHighlighter
): Promise<string | null> {
  const active = customHighlighter ?? registeredHighlighter;
  if (!active) return null;

  try {
    return (await active(code, theme)) ?? null;
  } catch {
    return null;
  }
}

/* __SWITCHBACK_DEV_SHIKI_BOOTSTRAP__ */
