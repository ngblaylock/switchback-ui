import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import type { Plugin, ResolvedConfig, ViteDevServer } from 'vite';
import { isBuiltinSlot } from '../icons/builtins.js';
import { getPresetSlotIcon, ICON_SLOT_PRESETS, isPresetSet } from '../icons/presets.js';
import type { IconData, IconSlotName } from '../types/icon.js';

export interface SwitchbackIconsPluginOptions {
  /**
   * Iconify API base URL used for dev-mode fallback fetches (and for runtime fetches
   * when `runtimeFallback` is enabled). Defaults to `'https://api.iconify.design'`.
   */
  apiUrl?: string;
  /**
   * Custom icons keyed by icon name (`'logo'` or `'custom:logo'`).
   * Values may be `IconData` objects or raw `<svg ...>...</svg>` strings.
   */
  custom?: Record<string, IconData | string>;
  /**
   * Default Iconify icon set prefix for unprefixed names (e.g. `'tabler'`, `'lucide'`, `'mdi'`).
   * Defaults to `'tabler'`. Pass `''` to disable unprefixed resolution.
   */
  defaultSet?: string;
  /**
   * Allow fetching missing icons from the Iconify API during `vite dev` (with disk caching
   * in `node_modules/.cache/switchback-icons`). Production builds are always strictly local-only
   * for statically discovered icons. Defaults to `true`.
   */
  devApi?: boolean;
  /**
   * Explicit safelist of icon names to bundle (required for dynamic icon names loaded from
   * databases, APIs, or runtime expressions unless `runtimeFallback` is enabled).
   */
  include?: string[];
  /**
   * Opt-in runtime Iconify API fallback in production for unknown dynamic icon names not
   * preloaded at build time (e.g. CMS or user-selected icons). Known/static icons remain
   * bundled locally with zero network requests. Defaults to `false`.
   */
  runtimeFallback?: boolean;
  /**
   * Directories (relative to Vite `root`) to scan for static icon usages.
   * Defaults to `['src']`.
   */
  scanDirs?: string[];
  /**
   * Per-slot overrides mapping built-in Switchback component icon slots to Iconify names
   * or inline `IconData`.
   */
  slots?: Partial<Record<IconSlotName, string | IconData>>;
  /**
   * Automatically map Switchback's built-in component slots to the matching preset when
   * `defaultSet` is a supported set (`tabler`, `lucide`, `mdi`, `ph`, `bi`, `bx`,
   * `heroicons`, `fa6-solid`). Defaults to `true`.
   */
  usePresetSlots?: boolean;
}

interface IconifyRawIcon {
  body: string;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
  hFlip?: boolean;
  vFlip?: boolean;
  rotate?: 0 | 1 | 2 | 3;
}

interface IconifyRawAlias {
  parent: string;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
  hFlip?: boolean;
  vFlip?: boolean;
  rotate?: 0 | 1 | 2 | 3;
}

interface IconifyJsonFile {
  prefix: string;
  icons: Record<string, IconifyRawIcon>;
  aliases?: Record<string, IconifyRawAlias>;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
}

const VIRTUAL_ID = 'virtual:switchback/icons';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;
const BOOTSTRAP_MARKER = '/* __SWITCHBACK_ICONS_BOOTSTRAP__ */';

const SCAN_EXTENSIONS = new Set(['.svelte', '.ts', '.js', '.mts', '.mjs', '.md', '.svx']);
const IGNORE_DIRS = new Set(['node_modules', '.svelte-kit', 'dist', '.git', 'build', '.vercel']);

const VALID_ICON_NAME_RE = /^[a-z0-9][a-z0-9-]*(?::[a-z0-9][a-z0-9-]*)?$/i;

// Matches static string icon attributes in Svelte/HTML templates and TS/JS props
const ICON_PROP_ATTR_RE =
  /\b(?:icon|iconLeft|iconRight|prependIcon|appendIcon)\s*=\s*(?:"([^"]+)"|'([^']+)'|\{\s*(?:"([^"]+)"|'([^']+)')\s*\})/g;
const ICON_OBJ_PROP_RE =
  /\b(?:icon|iconLeft|iconRight|prependIcon|appendIcon)\s*:\s*(?:"([^"]+)"|'([^']+)')/g;
const ICON_COMMENT_RE = /@switchback-icon\s+([a-z0-9][a-z0-9-]*(?::[a-z0-9][a-z0-9-]*)?)/gi;

function buildIconTagNameRegex(extraPrefix?: string): RegExp {
  const tagAlternatives = ['S?Icon'];
  if (extraPrefix && extraPrefix !== 'S') {
    const escaped = extraPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    tagAlternatives.push(`${escaped}Icon`);
  }
  return new RegExp(
    `<(?:${tagAlternatives.join('|')})\\b[^>]*?\\bname\\s*=\\s*(?:"([^"]+)"|'([^']+)'|\\{\\s*(?:"([^"]+)"|'([^']+)')\\s*\\})`,
    'gs'
  );
}

/**
 * Parses a raw `<svg ...>...</svg>` string into an Iconify-compatible `IconData` payload.
 */
export function parseSvgString(svg: string): IconData {
  const trimmed = svg.trim();
  const openTagMatch = trimmed.match(/<svg\b([^>]*)>/i);
  if (!openTagMatch) {
    return { body: trimmed, width: 24, height: 24 };
  }

  const attrs = openTagMatch[1] ?? '';
  let left = 0;
  let top = 0;
  let width = 24;
  let height = 24;

  const viewBoxMatch = attrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  if (viewBoxMatch) {
    const parts = viewBoxMatch[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
      [left, top, width, height] = parts;
    }
  } else {
    const widthMatch = attrs.match(/\bwidth\s*=\s*["']([0-9.]+)/i);
    const heightMatch = attrs.match(/\bheight\s*=\s*["']([0-9.]+)/i);
    if (widthMatch) width = Number(widthMatch[1]);
    if (heightMatch) height = Number(heightMatch[1]);
  }

  const body = trimmed
    .replace(/^[\s\S]*?<svg\b[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .trim();

  const data: IconData = { body, width, height };
  if (left !== 0) data.left = left;
  if (top !== 0) data.top = top;
  return data;
}

function normalizeCustomIcons(
  custom: Record<string, IconData | string> | undefined
): Map<string, IconData> {
  const map = new Map<string, IconData>();
  if (!custom) return map;

  for (const [key, value] of Object.entries(custom)) {
    map.set(key, typeof value === 'string' ? parseSvgString(value) : value);
  }
  return map;
}

function stripNonExecutableRegions(content: string, ext: string): string {
  let cleaned = content;
  if (ext === '.md' || ext === '.svx') {
    // Ignore fenced code blocks and inline code spans in Markdown docs
    cleaned = cleaned.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
    cleaned = cleaned.replace(/`[^`\n]+`/g, '');
  }
  // Ignore HTML/Svelte comments
  cleaned = cleaned.replace(/<!--[\s\S]*?-->/g, '');
  return cleaned;
}

function extractIconsFromContent(
  content: string,
  ext: string,
  customKeys: Set<string>,
  iconTagNameRe: RegExp
): Set<string> {
  const found = new Set<string>();
  const cleaned = stripNonExecutableRegions(content, ext);

  const record = (candidate: string | undefined) => {
    if (!candidate) return;
    const trimmed = candidate.trim();
    if (!trimmed) return;
    if (customKeys.has(trimmed) || VALID_ICON_NAME_RE.test(trimmed)) {
      found.add(trimmed);
    }
  };

  for (const regex of [iconTagNameRe, ICON_PROP_ATTR_RE]) {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(cleaned)) !== null) {
      record(match[1] ?? match[2] ?? match[3] ?? match[4]);
    }
  }

  ICON_OBJ_PROP_RE.lastIndex = 0;
  let objMatch: RegExpExecArray | null;
  while ((objMatch = ICON_OBJ_PROP_RE.exec(cleaned)) !== null) {
    record(objMatch[1] ?? objMatch[2]);
  }

  ICON_COMMENT_RE.lastIndex = 0;
  let commentMatch: RegExpExecArray | null;
  while ((commentMatch = ICON_COMMENT_RE.exec(cleaned)) !== null) {
    record(commentMatch[1]);
  }

  return found;
}

function collectFiles(dir: string, out: string[]): void {
  if (!existsSync(dir)) return;

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, out);
    } else if (entry.isFile() && SCAN_EXTENSIONS.has(path.extname(entry.name))) {
      out.push(fullPath);
    }
  }
}

function extractIconFromSet(setData: IconifyJsonFile, name: string): IconData | null {
  const defaultWidth = setData.width ?? 16;
  const defaultHeight = setData.height ?? 16;
  const defaultLeft = setData.left ?? 0;
  const defaultTop = setData.top ?? 0;

  let currentName = name;
  let hFlip = false;
  let vFlip = false;
  let rotate = 0;
  let width: number | undefined;
  let height: number | undefined;
  let left: number | undefined;
  let top: number | undefined;

  const visited = new Set<string>();

  while (true) {
    if (visited.has(currentName)) return null;
    visited.add(currentName);

    const direct = setData.icons[currentName];
    if (direct) {
      const mergedHFlip = Boolean(direct.hFlip) !== hFlip;
      const mergedVFlip = Boolean(direct.vFlip) !== vFlip;
      const mergedRotate = (((direct.rotate ?? 0) + rotate) % 4) as 0 | 1 | 2 | 3;

      const result: IconData = {
        body: direct.body,
        width: width ?? direct.width ?? defaultWidth,
        height: height ?? direct.height ?? defaultHeight
      };

      const resolvedLeft = left ?? direct.left ?? defaultLeft;
      const resolvedTop = top ?? direct.top ?? defaultTop;
      if (resolvedLeft !== 0) result.left = resolvedLeft;
      if (resolvedTop !== 0) result.top = resolvedTop;
      if (mergedHFlip) result.hFlip = true;
      if (mergedVFlip) result.vFlip = true;
      if (mergedRotate !== 0) result.rotate = mergedRotate;

      return result;
    }

    const alias = setData.aliases?.[currentName];
    if (!alias) return null;

    if (alias.hFlip) hFlip = !hFlip;
    if (alias.vFlip) vFlip = !vFlip;
    if (alias.rotate) rotate = (rotate + alias.rotate) % 4;
    if (width === undefined && alias.width !== undefined) width = alias.width;
    if (height === undefined && alias.height !== undefined) height = alias.height;
    if (left === undefined && alias.left !== undefined) left = alias.left;
    if (top === undefined && alias.top !== undefined) top = alias.top;

    currentName = alias.parent;
  }
}

export interface IconsInternalHooks {
  extraIcons?: string[];
  extraPrefix?: string;
}

export function createIconsPlugin(
  options: SwitchbackIconsPluginOptions = {},
  hooks: IconsInternalHooks = {}
): Plugin {
  const defaultSet =
    options.defaultSet === undefined ? 'tabler' : options.defaultSet.trim() || undefined;
  const usePresetSlots = options.usePresetSlots !== false;
  const devApi = options.devApi !== false;
  const runtimeFallback = options.runtimeFallback === true;
  const apiUrl = (options.apiUrl ?? 'https://api.iconify.design').replace(/\/+$/, '');
  const scanDirs = options.scanDirs ?? ['src'];
  const customIcons = normalizeCustomIcons(options.custom);
  const customKeys = new Set(customIcons.keys());
  const iconTagNameRe = buildIconTagNameRegex(hooks.extraPrefix);

  let root = process.cwd();
  let isBuild = false;
  let bundledKeys = new Set<string>();

  const localSetCache = new Map<string, IconifyJsonFile | null>();
  const devDiskCacheMemory = new Map<string, IconifyJsonFile>();

  function resolveLocalSet(prefix: string): IconifyJsonFile | null {
    if (localSetCache.has(prefix)) {
      return localSetCache.get(prefix) ?? null;
    }

    const anchor = existsSync(path.join(root, 'package.json'))
      ? path.join(root, 'package.json')
      : import.meta.url;
    const req = createRequire(anchor);

    const candidates = [`@iconify-json/${prefix}/icons.json`, `@iconify/json/json/${prefix}.json`];

    for (const candidate of candidates) {
      try {
        const resolvedPath = req.resolve(candidate);
        const parsed = JSON.parse(readFileSync(resolvedPath, 'utf8')) as IconifyJsonFile;
        localSetCache.set(prefix, parsed);
        return parsed;
      } catch {
        // Try next candidate
      }
    }

    localSetCache.set(prefix, null);
    return null;
  }

  function getDiskCachePath(prefix: string): string {
    return path.join(root, 'node_modules', '.cache', 'switchback-icons', `${prefix}.json`);
  }

  function readDevDiskCache(prefix: string): IconifyJsonFile {
    const inMem = devDiskCacheMemory.get(prefix);
    if (inMem) return inMem;

    const cachePath = getDiskCachePath(prefix);
    if (existsSync(cachePath)) {
      try {
        const parsed = JSON.parse(readFileSync(cachePath, 'utf8')) as IconifyJsonFile;
        devDiskCacheMemory.set(prefix, parsed);
        return parsed;
      } catch {
        // Ignore corrupted cache file and rebuild it
      }
    }

    const fresh: IconifyJsonFile = { prefix, icons: {}, aliases: {} };
    devDiskCacheMemory.set(prefix, fresh);
    return fresh;
  }

  function writeDevDiskCache(prefix: string, data: IconifyJsonFile): void {
    try {
      const cachePath = getDiskCachePath(prefix);
      mkdirSync(path.dirname(cachePath), { recursive: true });
      writeFileSync(cachePath, JSON.stringify(data), 'utf8');
    } catch {
      // Cache persistence is best-effort
    }
  }

  async function fetchDevIcons(prefix: string, names: string[]): Promise<void> {
    if (!devApi || names.length === 0) return;

    const cache = readDevDiskCache(prefix);
    const missing = names.filter((n) => !extractIconFromSet(cache, n));
    if (missing.length === 0) return;

    const chunkSize = 40;
    let updated = false;

    for (let i = 0; i < missing.length; i += chunkSize) {
      const chunk = missing.slice(i, i + chunkSize);
      const url = `${apiUrl}/${encodeURIComponent(prefix)}.json?icons=${encodeURIComponent(
        chunk.join(',')
      )}`;

      try {
        const response = await fetch(url);
        if (!response.ok) continue;
        const json = (await response.json()) as Partial<IconifyJsonFile>;

        if (json.width !== undefined && cache.width === undefined) cache.width = json.width;
        if (json.height !== undefined && cache.height === undefined) cache.height = json.height;
        if (json.icons) {
          for (const [k, v] of Object.entries(json.icons)) {
            cache.icons[k] = v;
            updated = true;
          }
        }
        if (json.aliases) {
          cache.aliases = { ...cache.aliases, ...json.aliases };
          updated = true;
        }
      } catch {
        // Offline in dev; missing icons fall back gracefully
      }
    }

    if (updated) {
      writeDevDiskCache(prefix, cache);
    }
  }

  function resolveRawToQualified(raw: string): string | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (customKeys.has(trimmed)) return trimmed;
    if (trimmed.includes(':')) return trimmed;

    if (isBuiltinSlot(trimmed)) {
      const slotOverride = options.slots?.[trimmed];
      if (typeof slotOverride === 'string') {
        return slotOverride.includes(':')
          ? slotOverride
          : defaultSet
            ? `${defaultSet}:${slotOverride}`
            : null;
      }
      if (slotOverride) return null; // inline IconData handled in config
      if (usePresetSlots && defaultSet) {
        // Built-in fallback SVGs are already Tabler glyphs, so skip forcing a Tabler
        // Iconify lookup when `@iconify-json/tabler` is not installed.
        if (defaultSet === 'tabler' && !resolveLocalSet('tabler')) {
          return null;
        }
        const presetIcon = getPresetSlotIcon(defaultSet, trimmed);
        if (presetIcon) return presetIcon;
      }
      return null; // Built-in fallback SVG handles it
    }

    return defaultSet ? `${defaultSet}:${trimmed}` : null;
  }

  function gatherRequiredIcons(): Set<string> {
    const rawNames = new Set<string>();

    // 1. Static source scan
    const files: string[] = [];
    for (const dir of scanDirs) {
      collectFiles(path.resolve(root, dir), files);
    }

    for (const file of files) {
      try {
        const content = readFileSync(file, 'utf8');
        for (const name of extractIconsFromContent(
          content,
          path.extname(file),
          customKeys,
          iconTagNameRe
        )) {
          rawNames.add(name);
        }
      } catch {
        // Skip unreadable files
      }
    }

    // 2. Explicit safelist & icons referenced via component defaults
    for (const name of options.include ?? []) {
      rawNames.add(name);
    }
    for (const name of hooks.extraIcons ?? []) {
      rawNames.add(name);
    }

    // 3. Explicit slot overrides
    if (options.slots) {
      for (const value of Object.values(options.slots)) {
        if (typeof value === 'string') {
          rawNames.add(value);
        }
      }
    }

    // 4. Built-in component preset slots when defaultSet matches a known Iconify preset
    //    (skip forcing Tabler slots if `@iconify-json/tabler` is not installed, since built-ins are already Tabler)
    if (usePresetSlots && isPresetSet(defaultSet)) {
      const canUseBuiltinTabler = defaultSet === 'tabler' && !resolveLocalSet('tabler');
      if (!canUseBuiltinTabler) {
        for (const mapped of Object.values(ICON_SLOT_PRESETS[defaultSet])) {
          rawNames.add(mapped);
        }
      }
    }

    const qualified = new Set<string>();
    for (const raw of rawNames) {
      const resolved = resolveRawToQualified(raw);
      if (resolved) qualified.add(resolved);
    }
    return qualified;
  }

  async function resolveIconForKey(
    qualified: string,
    allowDevApi: boolean
  ): Promise<IconData | null> {
    const custom = customIcons.get(qualified);
    if (custom) return custom;

    const colonIndex = qualified.indexOf(':');
    if (colonIndex === -1) return null;

    const prefix = qualified.slice(0, colonIndex);
    const name = qualified.slice(colonIndex + 1);

    const localSet = resolveLocalSet(prefix);
    if (localSet) {
      return extractIconFromSet(localSet, name);
    }

    if (allowDevApi && devApi) {
      const diskCache = readDevDiskCache(prefix);
      const cached = extractIconFromSet(diskCache, name);
      if (cached) return cached;

      await fetchDevIcons(prefix, [name]);
      return extractIconFromSet(readDevDiskCache(prefix), name);
    }

    return null;
  }

  async function generateVirtualModule(): Promise<string> {
    const required = gatherRequiredIcons();
    const resolvedIcons: Record<string, IconData> = {};

    // Always include explicitly registered custom icons
    for (const [key, data] of customIcons.entries()) {
      resolvedIcons[key] = data;
    }

    // Group Iconify lookups by prefix
    const byPrefix = new Map<string, string[]>();
    for (const key of required) {
      if (resolvedIcons[key]) continue;
      const colonIndex = key.indexOf(':');
      if (colonIndex === -1) continue;
      const prefix = key.slice(0, colonIndex);
      const name = key.slice(colonIndex + 1);
      const list = byPrefix.get(prefix) ?? [];
      list.push(name);
      byPrefix.set(prefix, list);
    }

    const missingSets = new Map<string, string[]>();
    const missingIcons: string[] = [];

    for (const [prefix, names] of byPrefix.entries()) {
      const localSet = resolveLocalSet(prefix);

      if (localSet) {
        for (const name of names) {
          const data = extractIconFromSet(localSet, name);
          if (data) {
            resolvedIcons[`${prefix}:${name}`] = data;
          } else {
            missingIcons.push(`${prefix}:${name}`);
          }
        }
        continue;
      }

      if (isBuild) {
        missingSets.set(prefix, names);
        continue;
      }

      // Dev mode: load from disk cache and batch-fetch any misses from Iconify API
      await fetchDevIcons(prefix, names);
      const devCache = readDevDiskCache(prefix);
      for (const name of names) {
        const data = extractIconFromSet(devCache, name);
        if (data) {
          resolvedIcons[`${prefix}:${name}`] = data;
        }
      }
    }

    if (isBuild) {
      const errors: string[] = [];

      for (const [prefix, names] of missingSets.entries()) {
        const preview = names
          .slice(0, 5)
          .map((n) => `${prefix}:${n}`)
          .join(', ');
        const suffix = names.length > 5 ? ` (+${names.length - 5} more)` : '';
        errors.push(
          `[switchback-ui] Cannot bundle icon(s) for set "${prefix}" in production build (${preview}${suffix}).\n` +
            `  Install the icon set locally as a devDependency:\n` +
            `    npm install -D @iconify-json/${prefix}\n` +
            `  (Or install all Iconify sets with \`npm install -D @iconify/json\`, or pass custom SVGs via \`icons.custom\`.)`
        );
      }

      if (missingIcons.length > 0) {
        errors.push(
          `[switchback-ui] The following icon(s) were not found in their installed @iconify-json/* packages:\n` +
            missingIcons.map((icon) => `  - ${icon}`).join('\n') +
            `\n  Verify icon names at https://icon-sets.iconify.design/`
        );
      }

      if (errors.length > 0) {
        throw new Error(errors.join('\n\n'));
      }
    }

    bundledKeys = new Set(Object.keys(resolvedIcons));

    const exports = [
      `export const defaultSet = ${JSON.stringify(defaultSet)};`,
      `export const devEndpoint = ${JSON.stringify(!isBuild)};`,
      `export const runtimeFallback = ${JSON.stringify(runtimeFallback)};`,
      `export const usePresetSlots = ${JSON.stringify(usePresetSlots)};`,
      `export const slots = ${JSON.stringify(options.slots ?? {})};`,
      `export const icons = ${JSON.stringify(resolvedIcons)};`
    ];

    if (runtimeFallback) {
      exports.push(`export const apiUrl = ${JSON.stringify(apiUrl)};`);
    }

    return exports.join('\n');
  }

  return {
    name: 'switchback-ui:icons',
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

    configResolved(resolved: ResolvedConfig) {
      root = resolved.root;
      isBuild = resolved.command === 'build';
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
    },

    async load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return await generateVirtualModule();
      }
    },

    transform(code, id) {
      if (code.includes(BOOTSTRAP_MARKER)) {
        const transformed =
          `import * as __switchbackIconsBundle from '${VIRTUAL_ID}';\n` +
          code.replace(BOOTSTRAP_MARKER, 'configureIcons(__switchbackIconsBundle);');
        return {
          code: transformed,
          map: null
        };
      }
      void id;
      return null;
    },

    configureServer(server: ViteDevServer) {
      // Dev-only endpoint for dynamic icons not discovered by static scanning
      server.middlewares.use('/__switchback/icon', async (req, res) => {
        try {
          const url = new URL(req.url ?? '', 'http://localhost');
          const name = url.searchParams.get('name')?.trim();
          if (!name) {
            res.statusCode = 400;
            res.end('Missing icon name');
            return;
          }

          const data = await resolveIconForKey(name, true);
          if (!data) {
            res.statusCode = 404;
            res.end('Icon not found');
            return;
          }

          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        } catch {
          res.statusCode = 500;
          res.end('Failed to resolve icon');
        }
      });
    },

    handleHotUpdate({ file, server }) {
      const ext = path.extname(file);
      if (!SCAN_EXTENSIONS.has(ext)) return;
      try {
        const content = readFileSync(file, 'utf8');
        const names = extractIconsFromContent(content, ext, customKeys, iconTagNameRe);
        let needsReload = false;

        for (const raw of names) {
          const qualified = resolveRawToQualified(raw);
          if (qualified && !bundledKeys.has(qualified)) {
            needsReload = true;
            break;
          }
        }

        if (needsReload) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            return [mod];
          }
        }
      } catch {
        // Ignore transient read errors during save
      }
    }
  };
}
