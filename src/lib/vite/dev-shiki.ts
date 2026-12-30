import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';

export interface SwitchbackDevToolsPluginOptions {
  /**
   * Dark-mode Shiki theme preloaded for `<Debug>` when optional peer `shiki` is installed.
   * Defaults to `'material-theme'`.
   */
  darkShikiTheme?: string;
  /**
   * Light-mode Shiki theme preloaded for `<Debug>` when optional peer `shiki` is installed.
   * Defaults to `'github-light'`.
   */
  lightShikiTheme?: string;
  /**
   * Shorthand alias for `darkShikiTheme` (also used as the single theme when only one is needed).
   */
  shikiTheme?: string;
}

const VIRTUAL_ID = 'virtual:switchback/dev-shiki';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;
const BOOTSTRAP_MARKER = '/* __SWITCHBACK_DEV_SHIKI_BOOTSTRAP__ */';
const VALID_THEME_RE = /^[a-z0-9-]+$/i;

function canResolveFrom(root: string, specifier: string): boolean {
  const anchor = existsSync(path.join(root, 'package.json'))
    ? path.join(root, 'package.json')
    : import.meta.url;
  try {
    createRequire(anchor).resolve(specifier);
    return true;
  } catch {
    return false;
  }
}

function sanitizeTheme(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && VALID_THEME_RE.test(trimmed) ? trimmed : fallback;
}

/**
 * Progressively wires optional peer `shiki` (fine-grained JS engine + JSON grammar +
 * dual light/dark themes) into `<Debug>` when installed,
 * while emitting a zero-dependency no-op when `shiki` is absent.
 */
export function createDevShikiPlugin(options: SwitchbackDevToolsPluginOptions = {}): Plugin {
  const lightTheme = sanitizeTheme(options.lightShikiTheme, 'github-light');
  const darkTheme = sanitizeTheme(options.darkShikiTheme ?? options.shikiTheme, 'material-theme');
  let root = process.cwd();

  return {
    name: 'switchback-ui:dev-shiki',
    enforce: 'pre',

    configResolved(resolved: ResolvedConfig) {
      root = resolved.root;
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
    },

    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;

      const lightSpecifier = `@shikijs/themes/${lightTheme}`;
      const darkSpecifier = `@shikijs/themes/${darkTheme}`;
      const hasFineGrained =
        canResolveFrom(root, 'shiki/core') &&
        canResolveFrom(root, 'shiki/engine/javascript') &&
        canResolveFrom(root, '@shikijs/langs/json') &&
        canResolveFrom(root, lightSpecifier) &&
        canResolveFrom(root, darkSpecifier);

      if (!hasFineGrained) {
        return 'export const highlightJson = null;\n';
      }

      const uniqueThemeSpecifiers =
        lightSpecifier === darkSpecifier ? [lightSpecifier] : [lightSpecifier, darkSpecifier];

      return `
let highlighterPromise;

async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
        import('shiki/core'),
        import('shiki/engine/javascript')
      ]);
      return createHighlighterCore({
        themes: [${uniqueThemeSpecifiers.map((s) => `import(${JSON.stringify(s)})`).join(', ')}],
        langs: [import('@shikijs/langs/json')],
        engine: createJavaScriptRegexEngine()
      });
    })();
  }
  return highlighterPromise;
}

const warnedThemes = new Set();

export async function highlightJson(code, theme) {
  const highlighter = await getHighlighter();
  const loadedThemes = highlighter.getLoadedThemes();
  let resolvedLight = ${JSON.stringify(lightTheme)};
  let resolvedDark = ${JSON.stringify(darkTheme)};

  if (theme) {
    if (loadedThemes.includes(theme)) {
      resolvedDark = theme;
    } else if (!warnedThemes.has(theme)) {
      warnedThemes.add(theme);
      console.warn(
        '[switchback-ui] Shiki theme "' +
          theme +
          '" is not preloaded for <Debug>. Add it via switchback({ devTools: { darkShikiTheme: "' +
          theme +
          '" } }) (or lightShikiTheme) in your Vite config.'
      );
    }
  }

  return highlighter.codeToHtml(code, {
    lang: 'json',
    themes: {
      light: resolvedLight,
      dark: resolvedDark
    },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          delete node.properties.style;
          delete node.properties.tabindex;
        }
      }
    ]
  });
}
`;
    },

    transform(code) {
      if (code.includes(BOOTSTRAP_MARKER)) {
        return {
          code:
            `import { highlightJson as __switchbackDevHighlightJson } from '${VIRTUAL_ID}';\n` +
            code.replace(
              BOOTSTRAP_MARKER,
              'if (__switchbackDevHighlightJson) registerDebugHighlighter(__switchbackDevHighlightJson);'
            ),
          map: null
        };
      }
      return null;
    }
  };
}
