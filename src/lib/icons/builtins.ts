import type { IconData, IconSlotName } from '../types/icon.js';

const stroke = (inner: string): IconData => ({
  width: 24,
  height: 24,
  body: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${inner}</g>`
});

const path = (d: string): IconData => stroke(`<path d="${d}"/>`);

/**
 * Built-in 24x24 inline SVG fallbacks for Switchback UI's internal component chrome.
 * Used automatically when no Iconify set is configured or as a guaranteed no-layout-shift fallback.
 *
 * Sourced from Tabler Icons (https://github.com/tabler/tabler-icons)
 * Copyright (c) 2020-2026 Paweł Kuna — MIT License
 */
export const BUILTIN_ICONS: Record<IconSlotName, IconData> = {
  'arrow-down': path('M12 5v14m6-6l-6 6m-6-6l6 6'),
  'arrow-left': path('M5 12h14M5 12l6 6m-6-6l6-6'),
  'arrow-right': path('M5 12h14m-6 6l6-6m-6-6l6 6'),
  'arrow-up': path('M12 5v14m6-8l-6-6m-6 6l6-6'),
  bug: path(
    'M9 9V8a3 3 0 0 1 6 0v1M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1-10 0v-3a6 6 0 0 1 1-3m-5 4h4m10 0h4m-9 7v-6m-8 5l3.35-2M20 19l-3.35-2M4 7l3.75 2.4M20 7l-3.75 2.4'
  ),
  calendar: path(
    'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm12-4v4M8 3v4m-4 4h16'
  ),
  check: path('m5 12l5 5L20 7'),
  'chevron-down': path('m6 9l6 6l6-6'),
  'chevron-left': path('m15 6l-6 6l6 6'),
  'chevron-right': path('m9 6l6 6l-6 6'),
  'chevron-up': path('m6 15l6-6l6 6'),
  clock: stroke('<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0"/><path d="M12 7v5l3 3"/>'),
  close: path('M18 6L6 18M6 6l12 12'),
  copy: stroke(
    '<path d="M7 9.667A2.667 2.667 0 0 1 9.667 7h8.666A2.667 2.667 0 0 1 21 9.667v8.666A2.667 2.667 0 0 1 18.333 21H9.667A2.667 2.667 0 0 1 7 18.333z"/><path d="M4.012 16.737A2 2 0 0 1 3 15V5c0-1.1.9-2 2-2h10c.75 0 1.158.385 1.5 1"/>'
  ),
  danger: path('M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-4v4m0 4h.01'),
  'external-link': path(
    'M12 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6m-7 1l9-9m-5 0h5v5'
  ),
  eye: stroke(
    '<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0"/><path d="M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6"/>'
  ),
  'eye-off': stroke(
    '<path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673A8.7 8.7 0 0 1 12 18q-5.4 0-9-6q1.908-3.18 4.32-4.674m2.86-1.146A9 9 0 0 1 12 6q5.4 0 9 6q-1 1.665-2.138 2.87M3 3l18 18"/>'
  ),
  info: stroke('<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-3h.01"/><path d="M11 12h1v4h1"/>'),
  menu: path('M4 6h16M4 12h16M4 18h16'),
  minus: path('M5 12h14'),
  moon: path('M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z'),
  plus: path('M12 5v14m-7-7h14'),
  search: path('M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6'),
  success: stroke('<path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/>'),
  sun: path(
    'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0m-5 0h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7l-.7.7m0 11.4l.7.7m-12.1-.7l-.7.7'
  ),
  tools: stroke(
    '<path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4"/><path d="M12 8L7 3L3 7l5 5M7 8L5.5 9.5M16 12l5 5l-4 4l-5-5m4 1l-1.5 1.5"/>'
  ),
  upload: path('M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 9l5-5l5 5m-5-5v12'),
  warning: path(
    'M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01'
  )
};

export function isBuiltinSlot(name: string): name is IconSlotName {
  return Object.prototype.hasOwnProperty.call(BUILTIN_ICONS, name);
}
