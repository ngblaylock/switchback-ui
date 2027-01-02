import fs from 'node:fs';
import path from 'node:path';
import { BUILTIN_ICONS } from '../icons/builtins.js';
import type {
  ResolvedComponentsOptions,
  SwitchbackComponentSource,
  SwitchbackTypesOptions,
  TypeConfigList
} from './types.js';

export const DEFAULT_COLORS = ['accent', 'brand', 'danger', 'info', 'success', 'warning'] as const;
export const DEFAULT_THEMES = ['dark', 'light'] as const;
export const DEFAULT_BREAKPOINTS = ['sm', 'md', 'lg', 'xl', 'xxl'] as const;
export const DEFAULT_SPACERS: readonly (number | string)[] = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export const DEFAULT_GRID_COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export const DEFAULT_ROW_COLS = [1, 2, 3, 4, 5, 6] as const;
export const DEFAULT_ICON_SLOTS: readonly string[] = Object.keys(BUILTIN_ICONS).sort();

interface ResolvedTypeList<T extends string | number> {
  added: T[];
  excluded: T[];
  finalValues: T[];
  hasChanges: boolean;
}

function unique<T>(items: readonly T[]): T[] {
  return Array.from(new Set(items));
}

export function resolveTypeList<T extends string | number>(
  defaults: readonly T[],
  config?: TypeConfigList<T>
): ResolvedTypeList<T> {
  if (!config) {
    return {
      added: [],
      excluded: [],
      finalValues: [...defaults],
      hasChanges: false
    };
  }

  let base: readonly T[] = defaults;
  let extend: readonly T[] = [];
  let exclude: readonly T[] = [];

  if (Array.isArray(config)) {
    extend = config;
  } else if (typeof config === 'object') {
    const listConfig = config as {
      exclude?: readonly T[];
      extend?: readonly T[];
      replace?: readonly T[];
    };
    if (listConfig.replace !== undefined) {
      base = listConfig.replace;
    }
    extend = listConfig.extend ?? [];
    exclude = listConfig.exclude ?? [];
  }

  const excludeSet = new Set<T>(exclude);
  const defaultSet = new Set<T>(defaults);

  const finalValues = unique([...base, ...extend]).filter((item) => !excludeSet.has(item));
  const finalSet = new Set<T>(finalValues);

  const added = finalValues.filter((item) => !defaultSet.has(item));
  const excluded = defaults.filter((item) => !finalSet.has(item));

  return {
    added,
    excluded,
    finalValues,
    hasChanges: added.length > 0 || excluded.length > 0
  };
}

function resolveNumericList(
  defaults: readonly number[],
  config?: number | TypeConfigList<number>
): ResolvedTypeList<number> {
  if (typeof config === 'number') {
    const count = Math.max(1, Math.floor(config));
    const replace = Array.from({ length: count }, (_, i) => i + 1);
    return resolveTypeList(defaults, { replace });
  }
  return resolveTypeList(defaults, config);
}

function formatLiteral(value: string | number): string {
  if (typeof value === 'number') return String(value);
  const escaped = value
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return `'${escaped}'`;
}

function formatUnion(items: readonly string[], fallback = 'never'): string {
  return items.length === 0 ? fallback : items.join(' | ');
}

function formatLiteralUnion(
  values: readonly (string | number)[],
  allowArbitrary = false,
  fallback = 'never'
): string {
  const formatted = values.map(formatLiteral);
  if (allowArbitrary) {
    formatted.push('(string & {})');
  }
  return formatUnion(formatted, fallback);
}

function buildTypeOverrideEntries(types: SwitchbackTypesOptions): string[] {
  const allowArbitrary = Boolean(types.allowArbitrary);

  const rawBreakpoints = resolveTypeList<string>(DEFAULT_BREAKPOINTS, types.breakpoints);
  const breakpoints = rawBreakpoints.finalValues.filter((bp) => bp !== 'xs');

  const colors = resolveTypeList<string>(DEFAULT_COLORS, types.colors);
  const themes = resolveTypeList<string>(DEFAULT_THEMES, types.themes);
  const spacers = resolveTypeList<number | string>(DEFAULT_SPACERS, types.spacers);
  const gridColumns = resolveNumericList(DEFAULT_GRID_COLUMNS, types.gridColumns);
  const rowCols = resolveNumericList(DEFAULT_ROW_COLS, types.rowCols);

  const maxCol = gridColumns.finalValues.length > 0 ? Math.max(...gridColumns.finalValues) : 12;
  const colOffsets = Array.from({ length: Math.max(1, maxCol) }, (_, i) => i);

  const entries: string[] = [
    `    breakpoint: ${formatLiteralUnion(breakpoints, allowArbitrary)};`,
    `    colOffset: ${formatLiteralUnion(colOffsets)};`,
    `    colSpan: ${formatLiteralUnion(gridColumns.finalValues)};`,
    `    color: ${formatLiteralUnion(colors.finalValues, allowArbitrary)};`
  ];

  if (types.icons !== undefined) {
    const icons = resolveTypeList<string>(DEFAULT_ICON_SLOTS, types.icons);
    entries.push(`    icon: ${formatLiteralUnion(icons.finalValues, allowArbitrary)};`);
  }

  entries.push(
    `    rowCols: ${formatLiteralUnion(rowCols.finalValues)};`,
    `    spacer: ${formatLiteralUnion(spacers.finalValues, allowArbitrary)};`,
    `    theme: ${formatLiteralUnion(themes.finalValues, allowArbitrary)};`
  );

  return entries;
}

/**
 * Generates the contents of the ambient TypeScript declaration file (e.g. `src/switchback.d.ts`)
 * containing `SwitchbackTypeOverrides` (when `types` is configured) and global `S*` component
 * declarations (when `autoImport` is enabled).
 */
export function generateDeclarationContent(
  components: Map<string, SwitchbackComponentSource>,
  options: ResolvedComponentsOptions
): string {
  const lines: string[] = ['// Auto-generated by switchback-ui/vite — do not edit manually.', ''];

  if (options.types !== undefined) {
    lines.push(
      "declare module 'switchback-ui' {",
      '  interface SwitchbackTypeOverrides {',
      ...buildTypeOverrideEntries(options.types),
      '  }',
      '}',
      ''
    );
  }

  if (options.autoImportPrefix !== false && components.size > 0) {
    const byPackage = new Map<string, SwitchbackComponentSource[]>();
    for (const comp of components.values()) {
      const list = byPackage.get(comp.from) ?? [];
      list.push(comp);
      byPackage.set(comp.from, list);
    }

    const sortedPackages = Array.from(byPackage.keys()).sort((a, b) => a.localeCompare(b));

    lines.push('declare global {');
    for (const pkg of sortedPackages) {
      const sortedComps = (byPackage.get(pkg) ?? []).sort((a, b) => a.name.localeCompare(b.name));
      lines.push(`  // ${pkg}`);
      for (const comp of sortedComps) {
        lines.push(`  const ${options.autoImportPrefix}${comp.name}: ${comp.typeImport};`);
      }
      lines.push('');
    }
    lines.push('}', '');
  }

  lines.push('export {};', '');
  return lines.join('\n');
}

/**
 * Writes the ambient declaration file to disk if `options.dts` is enabled and content changed.
 * Returns `true` if the file was written or updated.
 */
export function writeDeclarationFile(
  projectRoot: string,
  components: Map<string, SwitchbackComponentSource>,
  options: ResolvedComponentsOptions
): boolean {
  if (options.dts === false) return false;
  if (options.autoImportPrefix === false && options.types === undefined) return false;

  const resolvedRoot = path.resolve(projectRoot);
  const dtsPath = path.resolve(resolvedRoot, options.dts);
  if (!dtsPath.startsWith(resolvedRoot + path.sep)) {
    throw new Error(
      `[switchback-ui/vite] Invalid dts path "${options.dts}": must resolve inside project root.`
    );
  }
  const content = generateDeclarationContent(components, options);

  if (fs.existsSync(dtsPath)) {
    const existing = fs.readFileSync(dtsPath, 'utf-8');
    if (existing === content) return false;
  }

  fs.mkdirSync(path.dirname(dtsPath), { recursive: true });
  fs.writeFileSync(dtsPath, content, 'utf8');
  return true;
}
