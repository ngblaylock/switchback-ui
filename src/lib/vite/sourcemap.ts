export interface SourceMapEdit {
  end: number;
  start: number;
  text: string;
}

export interface V3SourceMap {
  file: string;
  mappings: string;
  names: string[];
  sources: string[];
  sourcesContent: string[];
  version: 3;
}

const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function encodeVlq(value: number): string {
  let vlq = value < 0 ? (-value << 1) + 1 : value << 1;
  let encoded = '';
  do {
    let digit = vlq & 31;
    vlq >>>= 5;
    if (vlq > 0) digit |= 32;
    encoded += BASE64_CHARS[digit];
  } while (vlq > 0);
  return encoded;
}

function buildLineStarts(text: string): number[] {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) {
      starts.push(i + 1);
    }
  }
  return starts;
}

function offsetToLineCol(lineStarts: number[], offset: number): [number, number] {
  let low = 0;
  let high = lineStarts.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (lineStarts[mid] <= offset) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return [low, offset - lineStarts[low]];
}

/**
 * Builds a zero-dependency v3 source map mapping transformed line/column segments
 * back to `original` after applying non-overlapping `edits`.
 */
export function buildSourceMap(
  original: string,
  edits: readonly SourceMapEdit[],
  filename: string
): V3SourceMap {
  const sorted = [...edits].sort((a, b) => a.start - b.start || a.end - b.end);
  const origLineStarts = buildLineStarts(original);

  // Build segments describing each output slice: either verbatim original text or inserted text
  interface Segment {
    genStart: number;
    origEnd: number;
    origStart: number;
  }

  const segments: Segment[] = [];
  let origCursor = 0;
  let genCursor = 0;
  let generated = '';

  for (const edit of sorted) {
    if (edit.start > origCursor) {
      const slice = original.slice(origCursor, edit.start);
      segments.push({ genStart: genCursor, origStart: origCursor, origEnd: edit.start });
      generated += slice;
      genCursor += slice.length;
    }
    generated += edit.text;
    genCursor += edit.text.length;
    origCursor = edit.end;
  }

  if (origCursor < original.length) {
    const slice = original.slice(origCursor);
    segments.push({ genStart: genCursor, origStart: origCursor, origEnd: original.length });
    generated += slice;
  }

  const genLineStarts = buildLineStarts(generated);
  const lineMappings: string[][] = Array.from({ length: genLineStarts.length }, () => []);

  let prevOrigLine = 0;
  let prevOrigCol = 0;
  let prevGenLine = 0;
  let prevGenCol = 0;

  for (const seg of segments) {
    let cursor = seg.origStart;
    while (cursor < seg.origEnd) {
      const genOffset = seg.genStart + (cursor - seg.origStart);
      const [genLine, genCol] = offsetToLineCol(genLineStarts, genOffset);
      const [origLine, origCol] = offsetToLineCol(origLineStarts, cursor);

      if (genLine !== prevGenLine) {
        prevGenCol = 0;
        prevGenLine = genLine;
      }

      const encoded =
        encodeVlq(genCol - prevGenCol) +
        encodeVlq(0) +
        encodeVlq(origLine - prevOrigLine) +
        encodeVlq(origCol - prevOrigCol);

      lineMappings[genLine].push(encoded);
      prevGenCol = genCol;
      prevOrigLine = origLine;
      prevOrigCol = origCol;

      // Advance to the start of the next line inside this verbatim slice
      const nextNewline = original.indexOf('\n', cursor);
      if (nextNewline === -1 || nextNewline + 1 >= seg.origEnd) {
        break;
      }
      cursor = nextNewline + 1;
    }
  }

  return {
    version: 3,
    file: filename,
    sources: [filename],
    sourcesContent: [original],
    names: [],
    mappings: lineMappings.map((parts) => parts.join(',')).join(';')
  };
}
