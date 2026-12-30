import type { Plugin } from 'vite';
import type { LocaleConfig } from '../types/config.js';

const VIRTUAL_ID = 'virtual:switchback/config';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;
const BOOTSTRAP_MARKER = '/* __SWITCHBACK_CONFIG_BOOTSTRAP__ */';

/**
 * Bootstraps global BCP 47 `locale` and `dir` (RTL) defaults from `switchback-ui/vite`
 * into Switchback's reactive runtime (`configureLocale`) via a virtual module.
 */
export function createConfigPlugin(options: LocaleConfig = {}): Plugin {
  const payload: LocaleConfig = {};
  if (options.locale !== undefined) payload.locale = options.locale;
  if (options.dir !== undefined) payload.dir = options.dir;

  return {
    name: 'switchback-ui:config',
    enforce: 'pre',

    config() {
      return {
        optimizeDeps: {
          exclude: ['switchback-ui']
        },
        ssr: {
          noExternal: ['switchback-ui']
        }
      };
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
    },

    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;

      const lines: string[] = [];
      if (payload.locale !== undefined) {
        lines.push(`export const locale = ${JSON.stringify(payload.locale)};`);
      }
      if (payload.dir !== undefined) {
        lines.push(`export const dir = ${JSON.stringify(payload.dir)};`);
      }
      return lines.join('\n') + '\n';
    },

    transform(code) {
      if (code.includes(BOOTSTRAP_MARKER)) {
        return {
          code:
            `import * as __switchbackLocaleConfig from '${VIRTUAL_ID}';\n` +
            code.replace(BOOTSTRAP_MARKER, 'configureLocale(__switchbackLocaleConfig);'),
          map: null
        };
      }
      return null;
    }
  };
}
