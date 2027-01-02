import fs from 'node:fs';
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

const VALID_AUTO_IMPORT_PREFIX = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

export function resolveComponentsOptions(input: ComponentsPluginInput): ResolvedComponentsOptions {
  const autoImportConfig = input.autoImport;
  let autoImportPrefix: string | false = false;
  let richText = true;

  if (autoImportConfig === true) {
    autoImportPrefix = 'S';
  } else if (autoImportConfig && typeof autoImportConfig === 'object') {
    const rawPrefix = autoImportConfig.prefix?.trim();
    if (rawPrefix && !VALID_AUTO_IMPORT_PREFIX.test(rawPrefix)) {
      throw new Error(
        `[switchback-ui/vite] Invalid autoImport.prefix "${rawPrefix}": must be a valid JavaScript identifier prefix.`
      );
    }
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

function isSwitchbackOwnRepo(root: string): boolean {
  try {
    const pkgPath = path.join(root, 'package.json');
    if (!fs.existsSync(pkgPath)) return false;
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as { name?: unknown };
    return pkg.name === 'switchback-ui';
  } catch {
    return false;
  }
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
  let isSelfRepo = false;
  let components: Map<string, SwitchbackComponentSource> = new Map();

  return {
    name: 'switchback-ui:components',
    enforce: 'pre',

    configResolved(config) {
      projectRoot = config.root;
      isSelfRepo = isSwitchbackOwnRepo(projectRoot);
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
      if (isSelfRepo) {
        const normalized = path.normalize(cleanId);
        const selfLibComponentsDir = path.normalize(
          path.resolve(projectRoot, 'src', 'lib', 'components')
        );
        if (normalized.startsWith(selfLibComponentsDir + path.sep)) {
          return;
        }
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
