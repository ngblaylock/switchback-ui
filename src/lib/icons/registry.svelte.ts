import type { IconConfig, IconData, IconSlotName } from '../types/icon.js';
import { BUILTIN_ICONS, isBuiltinSlot } from './builtins.js';
import { getPresetSlotIcon } from './presets.js';

interface InternalIconConfig {
  apiUrl: string;
  defaultSet?: string;
  devEndpoint: boolean;
  runtimeFallback: boolean;
  slots: Partial<Record<IconSlotName, string | IconData>>;
  usePresetSlots: boolean;
}

const DEFAULT_API_URL = 'https://api.iconify.design';

const registeredIcons = new Map<string, IconData>();

const config: InternalIconConfig = {
  apiUrl: DEFAULT_API_URL,
  defaultSet: undefined,
  devEndpoint: false,
  runtimeFallback: false,
  slots: {},
  usePresetSlots: true
};

let revision = $state(0);

function bumpRevision(): void {
  revision += 1;
}

/**
 * Configures Switchback UI's runtime icon defaults (default Iconify set prefix,
 * per-slot overrides, and optional inline icon registrations).
 *
 * When using `switchback-ui/vite`, this is called automatically via the generated
 * `virtual:switchback/icons` bundle before your app renders.
 */
export function configureIcons(options: IconConfig & { devEndpoint?: boolean }): void {
  if ('apiUrl' in options && options.apiUrl) {
    config.apiUrl = options.apiUrl.replace(/\/+$/, '');
  }
  if ('defaultSet' in options) {
    config.defaultSet = options.defaultSet?.trim() || undefined;
  }
  if ('devEndpoint' in options && typeof options.devEndpoint === 'boolean') {
    config.devEndpoint = options.devEndpoint;
  }
  if ('runtimeFallback' in options && typeof options.runtimeFallback === 'boolean') {
    config.runtimeFallback = options.runtimeFallback;
  }
  if ('usePresetSlots' in options && typeof options.usePresetSlots === 'boolean') {
    config.usePresetSlots = options.usePresetSlots;
  }
  if (options.slots) {
    config.slots = { ...config.slots, ...options.slots };
  }
  if (options.icons) {
    for (const [key, data] of Object.entries(options.icons)) {
      registeredIcons.set(key, data);
    }
  }
  bumpRevision();
}

/**
 * Registers one or more Iconify-compatible SVG icon payloads at runtime.
 * Keys may be full `'prefix:name'` identifiers (e.g. `'tabler:home'`) or custom unprefixed names.
 */
export function registerIcons(icons: Record<string, IconData>): void {
  for (const [key, data] of Object.entries(icons)) {
    registeredIcons.set(key, data);
  }
  bumpRevision();
}

/** Returns a read-only snapshot of the current icon configuration. */
export function getIconConfig(): Readonly<{
  apiUrl: string;
  defaultSet: string | undefined;
  runtimeFallback: boolean;
  usePresetSlots: boolean;
}> {
  void revision;
  return {
    apiUrl: config.apiUrl,
    defaultSet: config.defaultSet,
    runtimeFallback: config.runtimeFallback,
    usePresetSlots: config.usePresetSlots
  };
}

/**
 * Resolves an icon identifier (`"home"`, `"mdi:home"`, or a built-in slot) to the
 * qualified Iconify name that should be looked up (or fetched in dev mode).
 */
export function resolveQualifiedIconName(rawName: string): string {
  void revision;
  const trimmed = rawName.trim();
  if (!trimmed) return '';

  if (trimmed.includes(':')) {
    return trimmed;
  }

  if (isBuiltinSlot(trimmed)) {
    const slotOverride = config.slots[trimmed];
    if (typeof slotOverride === 'string') {
      return slotOverride.includes(':')
        ? slotOverride
        : config.defaultSet
          ? `${config.defaultSet}:${slotOverride}`
          : slotOverride;
    }
    if (config.usePresetSlots && config.defaultSet) {
      const presetTarget = getPresetSlotIcon(config.defaultSet, trimmed);
      if (presetTarget) return presetTarget;
    }
  }

  return config.defaultSet ? `${config.defaultSet}:${trimmed}` : trimmed;
}

/**
 * Resolves an icon name or inline `IconData` payload synchronously from the registry
 * and built-in fallback glyphs. Returns `null` if not currently registered.
 */
export function resolveIcon(input: string | IconData): IconData | null {
  void revision;

  if (typeof input !== 'string') {
    return input;
  }

  const trimmed = input.trim();
  if (!trimmed) return null;

  // 1. Explicit prefix:name override (e.g. "mdi:home")
  if (trimmed.includes(':')) {
    return registeredIcons.get(trimmed) ?? null;
  }

  // 2. Direct unprefixed registration (e.g. custom local SVG registered as "logo")
  const direct = registeredIcons.get(trimmed);
  if (direct) return direct;

  // 3. Built-in semantic slot handling (explicit slot override -> set preset -> defaultSet -> fallback glyph)
  if (isBuiltinSlot(trimmed)) {
    const slotOverride = config.slots[trimmed];
    if (slotOverride) {
      if (typeof slotOverride !== 'string') {
        return slotOverride;
      }
      const overrideKey = slotOverride.includes(':')
        ? slotOverride
        : config.defaultSet
          ? `${config.defaultSet}:${slotOverride}`
          : slotOverride;
      const resolvedOverride = registeredIcons.get(overrideKey);
      if (resolvedOverride) return resolvedOverride;
    }

    if (config.usePresetSlots && config.defaultSet) {
      const presetKey = getPresetSlotIcon(config.defaultSet, trimmed);
      if (presetKey) {
        const presetIcon = registeredIcons.get(presetKey);
        if (presetIcon) return presetIcon;
      }
    }

    if (config.defaultSet) {
      const defaultKey = `${config.defaultSet}:${trimmed}`;
      const defaultIcon = registeredIcons.get(defaultKey);
      if (defaultIcon) return defaultIcon;
    }

    return BUILTIN_ICONS[trimmed];
  }

  // 4. Unprefixed icon resolved against the configured default Iconify set
  if (config.defaultSet) {
    const qualified = `${config.defaultSet}:${trimmed}`;
    return registeredIcons.get(qualified) ?? null;
  }

  return null;
}

interface IconifyApiResponse {
  icons?: Record<string, IconData>;
  aliases?: Record<string, Omit<IconData, 'body'> & { parent: string }>;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
}

function extractApiIcon(json: IconifyApiResponse, name: string): IconData | null {
  const defaultWidth = json.width ?? 16;
  const defaultHeight = json.height ?? 16;
  const defaultLeft = json.left ?? 0;
  const defaultTop = json.top ?? 0;

  let current = name;
  let hFlip = false;
  let vFlip = false;
  let rotate = 0;
  let width: number | undefined;
  let height: number | undefined;
  let left: number | undefined;
  let top: number | undefined;

  const visited = new Set<string>();

  while (true) {
    if (visited.has(current)) return null;
    visited.add(current);

    const direct = json.icons?.[current];
    if (direct && typeof direct.body === 'string') {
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

    const alias = json.aliases?.[current];
    if (!alias) return null;

    if (alias.hFlip) hFlip = !hFlip;
    if (alias.vFlip) vFlip = !vFlip;
    if (alias.rotate) rotate = (rotate + alias.rotate) % 4;
    if (width === undefined && alias.width !== undefined) width = alias.width;
    if (height === undefined && alias.height !== undefined) height = alias.height;
    if (left === undefined && alias.left !== undefined) left = alias.left;
    if (top === undefined && alias.top !== undefined) top = alias.top;

    current = alias.parent;
  }
}

const pendingFetches = new Set<string>();
const failedFetches = new Set<string>();
const warnedDevIcons = new Set<string>();

/**
 * Fallback loader for dynamic icon names not discovered by static scanning:
 * - In `vite dev` (when `switchback-ui/vite` middleware is active): queries `/__switchback/icon`
 *   and logs a warning unless `runtimeFallback` is explicitly enabled.
 * - In production (or without the Vite plugin): only fetches from `apiUrl` when
 *   `runtimeFallback: true` is explicitly configured; otherwise performs zero network requests.
 */
export function requestFallbackIcon(rawName: string): void {
  if (typeof window === 'undefined') return;
  if (!config.devEndpoint && !config.runtimeFallback) return;

  const qualified = resolveQualifiedIconName(rawName);
  const colonIndex = qualified.indexOf(':');
  if (colonIndex === -1) return;
  if (
    registeredIcons.has(qualified) ||
    pendingFetches.has(qualified) ||
    failedFetches.has(qualified)
  ) {
    return;
  }

  pendingFetches.add(qualified);

  if (config.devEndpoint) {
    if (!config.runtimeFallback && !warnedDevIcons.has(qualified)) {
      warnedDevIcons.add(qualified);
      console.warn(
        `[switchback-ui] Icon "${qualified}" was not preloaded at build time (likely dynamic). ` +
          `Loading via dev server fallback. Add "${qualified}" to \`icons.include\` in your ` +
          `switchback() Vite config (or enable \`icons.runtimeFallback: true\` for dynamic runtime icons).`
      );
    }

    fetch(`/__switchback/icon?name=${encodeURIComponent(qualified)}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as IconData | null;
      })
      .then((data) => {
        if (data && typeof data.body === 'string') {
          registerIcons({ [qualified]: data });
        } else {
          failedFetches.add(qualified);
        }
      })
      .catch(() => {
        failedFetches.add(qualified);
      })
      .finally(() => {
        pendingFetches.delete(qualified);
      });
    return;
  }

  // Opt-in runtime Iconify API fallback for unknown dynamic icons
  const prefix = qualified.slice(0, colonIndex);
  const iconName = qualified.slice(colonIndex + 1);
  const url = `${config.apiUrl}/${encodeURIComponent(prefix)}.json?icons=${encodeURIComponent(iconName)}`;

  fetch(url)
    .then(async (res) => {
      if (!res.ok) return null;
      return (await res.json()) as IconifyApiResponse;
    })
    .then((json) => {
      const data = json ? extractApiIcon(json, iconName) : null;
      if (data) {
        registerIcons({ [qualified]: data });
      } else {
        failedFetches.add(qualified);
      }
    })
    .catch(() => {
      failedFetches.add(qualified);
    })
    .finally(() => {
      pendingFetches.delete(qualified);
    });
}

/* __SWITCHBACK_ICONS_BOOTSTRAP__ */
