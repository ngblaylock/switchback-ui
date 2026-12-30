import type { Plugin } from 'vite';
import { createDevShikiPlugin } from './dev-shiki.js';
import type { SwitchbackDevPluginOptions } from './dev-shiki.js';
import { createIconsPlugin } from './icons.js';
import type { SwitchbackIconsPluginOptions } from './icons.js';

export type { SwitchbackDevPluginOptions } from './dev-shiki.js';
export type { SwitchbackIconsPluginOptions } from './icons.js';
export { parseSvgString } from './icons.js';

export interface SwitchbackViteOptions {
  /** Optional configuration for dev helper components (e.g. Shiki theme for `<Debug>`). */
  dev?: SwitchbackDevPluginOptions;
  /** Build-time icon preloading and Iconify configuration. */
  icons?: SwitchbackIconsPluginOptions;
}

/**
 * Switchback UI Vite plugin (`switchback-ui/vite`).
 *
 * Preloads and tree-shakes only the Iconify icons used in your app into a virtual
 * module so production builds ship zero runtime Iconify API calls and zero CLS.
 *
 * @example
 * ```ts
 * import { switchback } from 'switchback-ui/vite';
 *
 * export default defineConfig({
 *   plugins: [
 *     switchback({
 *       icons: {
 *         defaultSet: 'tabler',
 *         include: ['mdi:github']
 *       }
 *     }),
 *     sveltekit()
 *   ]
 * });
 * ```
 */
export function switchback(options: SwitchbackViteOptions = {}): Plugin[] {
  const plugins: Plugin[] = [createDevShikiPlugin(options.dev)];

  if (options.icons !== undefined) {
    plugins.push(createIconsPlugin(options.icons));
  }

  return plugins;
}
