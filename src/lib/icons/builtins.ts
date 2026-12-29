import type { IconData, IconSlotName } from '../types/icon.js';

const stroke = (inner: string): IconData => ({
  width: 24,
  height: 24,
  body: `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`
});

/**
 * Minimal, zero-dependency 24x24 inline SVG fallbacks authored for Switchback UI's
 * internal component chrome. Used automatically when no Iconify set is configured
 * or as a guaranteed zero-CLS fallback.
 */
export const BUILTIN_ICONS: Record<IconSlotName, IconData> = {
  'arrow-down': stroke('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'),
  'arrow-left': stroke('<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'),
  'arrow-right': stroke('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  'arrow-up': stroke('<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>'),
  calendar: stroke(
    '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>'
  ),
  check: stroke('<path d="M20 6 9 17l-5-5"/>'),
  'chevron-down': stroke('<path d="m6 9 6 6 6-6"/>'),
  'chevron-left': stroke('<path d="m15 18-6-6 6-6"/>'),
  'chevron-right': stroke('<path d="m9 18 6-6-6-6"/>'),
  'chevron-up': stroke('<path d="m18 15-6-6-6 6"/>'),
  clock: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  close: stroke('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  copy: stroke(
    '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  ),
  danger: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>'),
  'external-link': stroke(
    '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
  ),
  eye: stroke(
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'
  ),
  'eye-off': stroke(
    '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M2 2 22 22"/>'
  ),
  info: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),
  menu: stroke('<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
  minus: stroke('<path d="M5 12h14"/>'),
  moon: stroke('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
  plus: stroke('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  search: stroke('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>'),
  success: stroke('<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>'),
  sun: stroke(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'
  ),
  upload: stroke(
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>'
  ),
  warning: stroke(
    '<path d="m10.29 3.86-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.71-3.14l-8-14a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
  )
};

export function isBuiltinSlot(name: string): name is IconSlotName {
  return Object.prototype.hasOwnProperty.call(BUILTIN_ICONS, name);
}
