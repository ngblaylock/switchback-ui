import path from 'node:path';
import type { Plugin } from 'vite';
import { writeDeclarationFile } from './dts.js';
import { scanSwitchbackComponents } from './scan.js';
import { transformSvelteCode } from './transform.js';
import type {
  ResolvedComponentsOptions,
  SwitchbackAutoImportOptions,
  SwitchbackComponentDefaults,
  SwitchbackComponentSource,
  SwitchbackTypesOptions
} from './types.js';

export interface ComponentsPluginInput {
  autoImport?: boolean | SwitchbackAutoImportOptions;
  defaults?: SwitchbackComponentDefaults;
  dts?: string | false;
  types?: SwitchbackTypesOptions;
}

export function resolveComponentsOptions(input: ComponentsPluginInput): ResolvedComponentsOptions {
  const autoImportConfig = input.autoImport;
  let autoImportPrefix: string | false = false;
  let richText = true;

  if (autoImportConfig === true) {
    autoImportPrefix = 'S';
  } else if (autoImportConfig && typeof autoImportConfig === 'object') {
    const rawPrefix = autoImportConfig.prefix?.trim();
    autoImportPrefix = rawPrefix ? rawPrefix : 'S';
    richText = autoImportConfig.richText !== false;
  }

  const wantsDts = autoImportPrefix !== false || input.types !== undefined;
  let dts: string | false = false;
  if (input.dts === false) {
    dts = false;
  } else if (typeof input.dts === 'string') {
    dts = input.dts;
  } else if (wantsDts) {
    dts = 'src/switchback.d.ts';
  }

  return {
    autoImportPrefix,
    defaults: (input.defaults ?? {}) as Record<string, Record<string, unknown> | undefined>,
    dts,
    richText,
    types: input.types
  };
}

/**
 * Vite plugin handling:
 * - Opt-in `S*` auto-importing for Switchback UI components (no `globalDir`)
 * - Compile-time component default prop injection (with `class` prepending)
 * - Auto-generated `src/switchback.d.ts` ambient declarations (`SwitchbackTypeOverrides` + globals)
 */
export function createComponentsPlugin(input: ComponentsPluginInput): Plugin {
  const resolved = resolveComponentsOptions(input);
  let projectRoot = process.cwd();
  let components: Map<string, SwitchbackComponentSource> = new Map();

  return {
    name: 'switchback-ui:components',
    enforce: 'pre',

    configResolved(config) {
      projectRoot = config.root;
      if (resolved.autoImportPrefix !== false) {
        components = scanSwitchbackComponents(projectRoot, { richText: resolved.richText });
      }
      writeDeclarationFile(projectRoot, components, resolved);
    },

    transform(code, id) {
      const [cleanId, rawQuery] = id.split('?');
      if (!cleanId.endsWith('.svelte') || cleanId.includes('node_modules')) {
        return;
      }

      // Never self-transform Switchback UI's own library component sources
      const normalized = path.normalize(cleanId);
      const selfLibComponentsDir = path.normalize(
        path.resolve(projectRoot, 'src', 'lib', 'components')
      );
      if (normalized.startsWith(selfLibComponentsDir + path.sep)) {
        return;
      }

      // Skip virtual modules (style blocks, ?raw, ?url, ?inline, ?worker, ?svelte)
      if (
        rawQuery &&
        /(?:^|&)(?:raw|url|inline|worker|sharedworker|svelte)(?:=|&|$)/.test(rawQuery)
      ) {
        return;
      }

      return transformSvelteCode(code, cleanId, components, resolved);
    }
  };
}
