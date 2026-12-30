import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';
import { switchback } from './src/lib/vite/index.js';

const SHIKI_LANGS = [
  'svelte',
  'ts',
  'typescript',
  'js',
  'javascript',
  'scss',
  'css',
  'html',
  'bash',
  'sh',
  'json',
  'markdown',
  'md',
  'diff'
] as const;

export default defineConfig(async () => {
  const highlighter = await createHighlighter({
    themes: ['github-light', 'material-theme'],
    langs: [...SHIKI_LANGS]
  });

  const loadedLangs = new Set(highlighter.getLoadedLanguages());

  return {
    resolve: {
      alias: {
        'switchback-ui/dev': new URL('./src/lib/dev/index.ts', import.meta.url).pathname,
        'switchback-ui/vite': new URL('./src/lib/vite/index.ts', import.meta.url).pathname,
        'switchback-ui': new URL('./src/lib/index.ts', import.meta.url).pathname
      }
    },
    plugins: [
      switchback({
        icons: {
          defaultSet: 'tabler'
        }
      }),

      mdsvex({
        extensions: ['.svx', '.md'],
        heading_ids: true,
        unwrap_images: true,
        templates: {
          default: new URL('./src/routes/docs/DocsPageTemplate.svelte', import.meta.url)
        },
        highlight: (code, { lang, inline }) => {
          if (inline) return null;
          const resolvedLang = lang && loadedLangs.has(lang) ? lang : 'text';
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
        },
        plugins: [code_blocks(), figures(), anchors(), toc(), external_links(), page_data()]
      }),

      sveltekit({
        extensions: ['.svelte', '.svx', '.md'],
        compilerOptions: {
          // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
          runes: ({ filename }) =>
            filename.split(/[/\\]/).includes('node_modules') ? undefined : true
        },

        // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
        // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
        // See https://svelte.dev/docs/kit/adapters for more information about adapters.
        adapter: adapter()
      })
    ]
  };
});
