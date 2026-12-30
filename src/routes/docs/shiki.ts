import { createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

let highlighterPromise: Promise<HighlighterCore> | undefined;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [import('@shikijs/themes/github-light'), import('@shikijs/themes/material-theme')],
      langs: [
        import('@shikijs/langs/svelte'),
        import('@shikijs/langs/typescript'),
        import('@shikijs/langs/javascript'),
        import('@shikijs/langs/scss'),
        import('@shikijs/langs/css'),
        import('@shikijs/langs/html'),
        import('@shikijs/langs/bash'),
        import('@shikijs/langs/json')
      ],
      engine: createJavaScriptRegexEngine()
    });
  }
  return highlighterPromise;
}

const LANG_ALIASES: Record<string, string> = {
  ts: 'typescript',
  js: 'javascript',
  sh: 'bash'
};

/**
 * Highlights a code snippet with dual light/dark Shiki themes (`github-light` / `material-theme`,
 * fine-grained JS engine, zero WASM), stripping Shiki's inline `<pre>` background so Switchback
 * UI's `--s-code-block-bg` surface applies across themes.
 */
export async function highlightCode(code: string, lang = 'svelte'): Promise<string> {
  const highlighter = await getHighlighter();
  const normalized = LANG_ALIASES[lang] ?? lang;
  const loaded = highlighter.getLoadedLanguages();
  const resolvedLang = loaded.includes(normalized) ? normalized : 'text';

  return highlighter.codeToHtml(code, {
    lang: resolvedLang,
    themes: {
      light: 'github-light',
      dark: 'material-theme'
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
