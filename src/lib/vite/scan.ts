import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { SwitchbackComponentSource } from './types.js';

const ALL_CAPS_RE = /^[A-Z0-9_]+$/;
const PASCAL_CASE_RE = /^[A-Z][A-Za-z0-9]*$/;

/**
 * Extracts PascalCase runtime component and compound namespace export names
 * from a `.d.ts` or `.ts` barrel file, ignoring `export type`, `*Props`, and `ALL_CAPS` constants.
 */
export function extractExportedComponentNames(source: string): Set<string> {
  const names = new Set<string>();

  const runtimeContent = source
    .replace(/export\s+type\s+\{[^}]*\}[^;]*;?/g, '')
    .replace(/export\s+type\s+\w+[^;]*;?/g, '');

  const record = (name: string | undefined) => {
    if (!name) return;
    if (!PASCAL_CASE_RE.test(name)) return;
    if (ALL_CAPS_RE.test(name)) return;
    if (name.endsWith('Props')) return;
    names.add(name);
  };

  // 1. export * as Name from './...'
  for (const match of runtimeContent.matchAll(/export\s+\*\s+as\s+([A-Z]\w*)\b/g)) {
    record(match[1]);
  }

  // 2. export { default as Name } / export { Name1, Foo as Bar, type Skip }
  for (const match of runtimeContent.matchAll(/export\s*\{([^}]+)\}/g)) {
    const parts = match[1].split(',');
    for (const rawPart of parts) {
      const part = rawPart.trim();
      if (!part || part.startsWith('type ')) continue;
      const itemMatch = part.match(
        /^(?:default\s+as\s+([A-Z]\w*)|([A-Z]\w*)(?:\s+as\s+([A-Z]\w*))?)$/
      );
      if (!itemMatch) continue;
      record(itemMatch[3] || itemMatch[1] || itemMatch[2]);
    }
  }

  return names;
}

function resolveSwitchbackRoot(
  projectRoot: string,
  overrideRoot?: string
): { dir: string; ext: '.d.ts' | '.ts' } | null {
  if (overrideRoot) {
    if (fs.existsSync(path.join(overrideRoot, 'index.d.ts'))) {
      return { dir: overrideRoot, ext: '.d.ts' };
    }
    if (fs.existsSync(path.join(overrideRoot, 'index.ts'))) {
      return { dir: overrideRoot, ext: '.ts' };
    }
    return null;
  }

  const nodeModulesDist = path.resolve(projectRoot, 'node_modules', 'switchback-ui', 'dist');
  if (fs.existsSync(path.join(nodeModulesDist, 'index.d.ts'))) {
    return { dir: nodeModulesDist, ext: '.d.ts' };
  }

  try {
    const anchor = fs.existsSync(path.join(projectRoot, 'package.json'))
      ? path.join(projectRoot, 'package.json')
      : import.meta.url;
    const req = createRequire(anchor);
    const pkgJsonPath = req.resolve('switchback-ui/package.json');
    const resolvedDist = path.join(path.dirname(pkgJsonPath), 'dist');
    if (fs.existsSync(path.join(resolvedDist, 'index.d.ts'))) {
      return { dir: resolvedDist, ext: '.d.ts' };
    }
  } catch {
    // Fall back to self-relative resolution below
  }

  const selfDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (fs.existsSync(path.join(selfDir, 'index.d.ts'))) {
    return { dir: selfDir, ext: '.d.ts' };
  }
  if (fs.existsSync(path.join(selfDir, 'index.ts'))) {
    return { dir: selfDir, ext: '.ts' };
  }

  return null;
}

/**
 * Scans Switchback UI's own package exports (`switchback-ui`, plus `switchback-ui/rich-text`
 * when present) to build the component catalog for opt-in `S*` auto-imports and `.d.ts` generation.
 */
export function scanSwitchbackComponents(
  projectRoot: string,
  options: { richText?: boolean } = {},
  overrideRoot?: string
): Map<string, SwitchbackComponentSource> {
  const map = new Map<string, SwitchbackComponentSource>();
  const resolved = resolveSwitchbackRoot(projectRoot, overrideRoot);
  if (!resolved) return map;

  const scanEntry = (entryPath: string, pkgSpecifier: string) => {
    if (!fs.existsSync(entryPath)) return;
    const content = fs.readFileSync(entryPath, 'utf-8');
    for (const name of extractExportedComponentNames(content)) {
      map.set(name, {
        from: pkgSpecifier,
        name,
        typeImport: `typeof import('${pkgSpecifier}').${name}`
      });
    }
  };

  scanEntry(path.join(resolved.dir, `index${resolved.ext}`), 'switchback-ui');

  if (options.richText !== false) {
    scanEntry(
      path.join(resolved.dir, 'rich-text', `index${resolved.ext}`),
      'switchback-ui/rich-text'
    );
  }

  return map;
}
