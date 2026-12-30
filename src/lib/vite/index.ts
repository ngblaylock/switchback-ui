import type { Plugin } from 'vite';
import type { TextDirection } from '../types/config.js';
import { createComponentsPlugin, resolveComponentsOptions } from './components.js';
import { createConfigPlugin } from './config.js';
import { createDevShikiPlugin } from './dev-shiki.js';
import type { SwitchbackDevToolsPluginOptions } from './dev-shiki.js';
import { createIconsPlugin } from './icons.js';
import type { SwitchbackIconsPluginOptions } from './icons.js';
import type {
  SwitchbackAutoImportOptions,
  SwitchbackComponentDefaults,
  SwitchbackTypesOptions
} from './types.js';

export type { SwitchbackDevToolsPluginOptions } from './dev-shiki.js';
export type { SwitchbackIconsPluginOptions } from './icons.js';
export type {
  ResolvedComponentsOptions,
  SwitchbackAutoImportOptions,
  SwitchbackComponentDefaults,
  SwitchbackComponentSource,
  SwitchbackTypesOptions,
  TypeConfigList,
  TypedSwitchbackComponentDefaults
} from './types.js';

export { resolveComponentsOptions } from './components.js';
export { generateDeclarationContent, resolveTypeList, writeDeclarationFile } from './dts.js';
export { parseSvgString } from './icons.js';
export { extractExportedComponentNames, scanSwitchbackComponents } from './scan.js';
export { isAlreadyDeclaredOrImported, transformSvelteCode } from './transform.js';

export interface SwitchbackViteOptions {
  /**
   * Opt-in `S*` component auto-importing (`<SButton>`, `<SIconButton>`, `<SHStack>`, `<SDebug>`, etc.).
   * Pass `true` for the default `'S'` prefix, or an options object to customize prefix or subpaths.
   * @default false
   */
  autoImport?: boolean | SwitchbackAutoImportOptions;
  /**
   * Compile-time default props keyed by canonical Switchback UI component name
   * (e.g. `IconButton: { variant: 'ghost', class: 'rounded-pill' }`).
   *
   * Applies to both explicit imports (`<IconButton>`) and auto-imported tags (`<SIconButton>`).
   * Default `class` values are prepended before any per-instance `class` prop and never override it.
   */
  defaults?: SwitchbackComponentDefaults;
  /** Optional configuration for developer tool components (e.g. Shiki themes for `<Debug>`). */
  devTools?: SwitchbackDevToolsPluginOptions;
  /**
   * Global default text direction (`'auto'`, `'ltr'`, or `'rtl'`).
   * Bootstrapped into `configureLocale()` automatically.
   */
  dir?: TextDirection;
  /**
   * Output path (relative to Vite root) for the generated TypeScript ambient declarations file
   * when `autoImport` or `types` is enabled. Set to `false` to disable `.d.ts` generation.
   * @default 'src/switchback.d.ts' (only written when `autoImport` or `types` is configured)
   */
  dts?: string | false;
  /**
   * Build-time icon preloading and Iconify configuration.
   * Active by default with `defaultSet: 'tabler'` (strictly tree-shaken to referenced icons only).
   * Pass `false` to disable the icon Vite plugin completely.
   */
  icons?: false | SwitchbackIconsPluginOptions;
  /**
   * Global default BCP 47 locale tag (e.g. `'en-US'`, `'fr-FR'`, `'ar-SA'`).
   * Bootstrapped into `configureLocale()` automatically.
   */
  locale?: string;
  /**
   * Type-safe theme, color, breakpoint, spacer, and grid type customization
   * supporting `{ extend, replace, exclude }` (or array shorthand), matching your Sass config.
   */
  types?: SwitchbackTypesOptions;
}

function collectDefaultIconNames(
  defaults: Record<string, Record<string, unknown> | undefined> | undefined
): string[] {
  if (!defaults) return [];
  const names: string[] = [];
  for (const [compName, props] of Object.entries(defaults)) {
    if (!props) continue;
    for (const key of ['icon', 'iconLeft', 'iconRight', 'prependIcon', 'appendIcon']) {
      const val = props[key];
      if (typeof val === 'string' && val.trim()) {
        names.push(val.trim());
      }
    }
    if (compName === 'Icon' && typeof props.name === 'string' && props.name.trim()) {
      names.push(props.name.trim());
    }
  }
  return names;
}

/**
 * Switchback UI Vite plugin (`switchback-ui/vite`).
 *
 * Provides:
 * - Build-time Iconify icon preloading (defaults to `tabler`, strictly tree-shaken)
 * - Opt-in `S*` component auto-importing (`autoImport`)
 * - Compile-time default component props with non-overriding `class` prepending (`defaults`)
 * - Type-safe `{ extend, replace, exclude }` theme & layout declarations (`types` + `dts`)
 * - Global BCP 47 `locale` & `dir` (RTL) bootstrapping
 * - Automatic fine-grained Shiki highlighting for `<Debug>` when optional peer `shiki` is installed (`devTools`)
 */
export function switchback(options: SwitchbackViteOptions = {}): Plugin[] {
  const plugins: Plugin[] = [createDevShikiPlugin(options.devTools)];

  const resolvedComponents = resolveComponentsOptions({
    autoImport: options.autoImport,
    defaults: options.defaults,
    dts: options.dts,
    types: options.types
  });

  if (options.locale !== undefined || options.dir !== undefined) {
    plugins.push(createConfigPlugin({ dir: options.dir, locale: options.locale }));
  }

  if (options.icons !== false) {
    const extraIcons = collectDefaultIconNames(resolvedComponents.defaults);
    plugins.push(
      createIconsPlugin(options.icons ?? {}, {
        extraIcons,
        extraPrefix:
          resolvedComponents.autoImportPrefix !== false
            ? resolvedComponents.autoImportPrefix
            : undefined
      })
    );
  }

  const hasComponentsWork =
    resolvedComponents.autoImportPrefix !== false ||
    Object.keys(resolvedComponents.defaults).length > 0 ||
    resolvedComponents.types !== undefined ||
    typeof options.dts === 'string';

  if (hasComponentsWork) {
    plugins.push(
      createComponentsPlugin({
        autoImport: options.autoImport,
        defaults: options.defaults,
        dts: options.dts,
        types: options.types
      })
    );
  }

  return plugins;
}
