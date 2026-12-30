import type { IconData } from '../types/icon.js';

export interface IconifyRawAlias {
  height?: number;
  hFlip?: boolean;
  left?: number;
  parent: string;
  rotate?: 0 | 1 | 2 | 3;
  top?: number;
  vFlip?: boolean;
  width?: number;
}

export interface IconifyCollectionData {
  aliases?: Record<string, IconifyRawAlias>;
  height?: number;
  icons?: Record<string, IconData>;
  left?: number;
  top?: number;
  width?: number;
}

/**
 * Extracts an `IconData` payload from an Iconify collection JSON object,
 * resolving alias chains while merging flips, rotations, and viewBox overrides.
 */
export function extractIconFromCollection(
  collection: IconifyCollectionData,
  name: string
): IconData | null {
  const defaultWidth = collection.width ?? 16;
  const defaultHeight = collection.height ?? 16;
  const defaultLeft = collection.left ?? 0;
  const defaultTop = collection.top ?? 0;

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

    const direct = collection.icons?.[currentName];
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

    const alias = collection.aliases?.[currentName];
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
