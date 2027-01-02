const DANGEROUS_PAIRED_TAGS =
  /<\s*(script|foreignObject|iframe|object|embed|applet|base|meta|link)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;

const DANGEROUS_SINGLE_TAGS =
  /<\s*\/?\s*(script|foreignObject|iframe|object|embed|applet|base|meta|link)\b[^>]*\/?>/gi;

const EVENT_HANDLER_ATTR = /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi;

const DANGEROUS_URI_ATTR =
  /\s+((?:xlink:)?href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>]+))/gi;

const DANGEROUS_SCHEME = /^\s*(?:javascript|vbscript|data)\s*:/i;

/**
 * Lightweight default sanitizer for runtime-fetched SVG icon bodies.
 * Strips active/embedded elements (`<script>`, `<foreignObject>`, `<iframe>`, etc.),
 * inline `on*` event handlers, and `javascript:`/`vbscript:`/`data:` URI attributes
 * while preserving safe SVG shapes and internal `#id` references.
 */
export function sanitizeSvgBody(body: string): string {
  if (!body) return '';

  let sanitized = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(DANGEROUS_PAIRED_TAGS, '')
    .replace(DANGEROUS_SINGLE_TAGS, '')
    .replace(EVENT_HANDLER_ATTR, '');

  sanitized = sanitized.replace(
    DANGEROUS_URI_ATTR,
    (match, _attr, doubleQuoted, singleQuoted, unquoted) => {
      const rawValue = (doubleQuoted ?? singleQuoted ?? unquoted ?? '') as string;
      // Normalize control characters and whitespace before scheme check
      const normalized = rawValue.replace(/[\u0000-\u0020]+/g, '');
      if (DANGEROUS_SCHEME.test(normalized)) {
        return '';
      }
      return match;
    }
  );

  return sanitized;
}
