import { parse } from 'svelte/compiler';
import { buildSourceMap, type V3SourceMap } from './sourcemap.js';
import type { ResolvedComponentsOptions, SwitchbackComponentSource } from './types.js';

interface TextEdit {
  end: number;
  start: number;
  text: string;
}

interface AstNode {
  attributes?: AstAttribute[];
  end: number;
  expression?: { end: number; start: number };
  name?: string;
  start: number;
  type: string;
  [key: string]: unknown;
}

interface AstAttribute {
  end: number;
  expression?: { end: number; start: number };
  name?: string;
  start: number;
  type: string;
  value?: unknown;
}

interface ParsedSvelteAst {
  fragment: AstNode;
  instance?: { content: { end: number; start: number }; end: number; start: number } | null;
  module?: { content: { end: number; start: number }; end: number; start: number } | null;
}

const SWITCHBACK_PKG_RE = /^switchback-ui(?:\/rich-text)?$/;

/**
 * Replaces the inner contents of `<style ...>...</style>` blocks with spaces
 * so SCSS/LESS styles don't fail Svelte's built-in CSS parser while keeping byte offsets intact.
 */
function maskStyleBlocks(code: string): string {
  return code.replace(
    /(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,
    (_, open: string, body: string, close: string) => `${open}${' '.repeat(body.length)}${close}`
  );
}

/**
 * Replaces the inner contents of `<script ...>...</script>` blocks with spaces
 * as a fallback only if `parse()` rejects non-standard script syntax, preserving byte offsets.
 */
function maskScriptBlocks(code: string): string {
  return code.replace(
    /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
    (_, open: string, body: string, close: string) => `${open}${' '.repeat(body.length)}${close}`
  );
}

function parseTemplateAst(code: string): { ast: ParsedSvelteAst; parsedScripts: boolean } {
  const styleMasked = maskStyleBlocks(code);
  try {
    return {
      ast: parse(styleMasked, { modern: true }) as unknown as ParsedSvelteAst,
      parsedScripts: true
    };
  } catch {
    const fullyMasked = maskScriptBlocks(styleMasked);
    return {
      ast: parse(fullyMasked, { modern: true }) as unknown as ParsedSvelteAst,
      parsedScripts: false
    };
  }
}

function walkAst(node: unknown, visit: (node: AstNode) => void): void {
  if (!node || typeof node !== 'object') return;
  const astNode = node as AstNode;
  if (typeof astNode.type === 'string') {
    visit(astNode);
  }
  for (const value of Object.values(astNode)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        walkAst(item, visit);
      }
    } else if (value && typeof value === 'object' && typeof (value as AstNode).type === 'string') {
      walkAst(value, visit);
    }
  }
}

function stripJsCommentsAndStrings(source: string): string {
  return source.replace(
    /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    ' '
  );
}

const NON_REF_TS_PREFIX =
  /^TS(?:Type|Interface|Method|Property|Index|Call|Construct|Module|Namespace|Import|Enum)/;

/**
 * Walks an ESTree AST subtree and invokes `onIdentifier` for every runtime identifier
 * reference, skipping member property names, object/method keys, declarations, imports,
 * labels, and TypeScript type-only nodes.
 */
function walkExpressionIdentifiers(node: unknown, onIdentifier: (name: string) => void): void {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) {
      walkExpressionIdentifiers(item, onIdentifier);
    }
    return;
  }

  const astNode = node as Record<string, unknown>;
  const type = astNode.type;
  if (typeof type !== 'string') return;

  if (
    type === 'ImportDeclaration' ||
    type === 'ImportSpecifier' ||
    type === 'ImportDefaultSpecifier' ||
    type === 'ImportNamespaceSpecifier' ||
    type === 'ExportNamedDeclaration' ||
    type === 'ExportSpecifier' ||
    type === 'Literal' ||
    type === 'TemplateElement' ||
    type === 'Text' ||
    type === 'Comment' ||
    type === 'Style' ||
    NON_REF_TS_PREFIX.test(type)
  ) {
    return;
  }

  if (type === 'Identifier' && typeof astNode.name === 'string') {
    onIdentifier(astNode.name);
    return;
  }

  if (type === 'MemberExpression') {
    walkExpressionIdentifiers(astNode.object, onIdentifier);
    if (astNode.computed === true) {
      walkExpressionIdentifiers(astNode.property, onIdentifier);
    }
    return;
  }

  if (type === 'Property' || type === 'MethodDefinition' || type === 'PropertyDefinition') {
    if (astNode.computed === true) {
      walkExpressionIdentifiers(astNode.key, onIdentifier);
    }
    walkExpressionIdentifiers(astNode.value, onIdentifier);
    return;
  }

  if (type === 'VariableDeclarator') {
    walkExpressionIdentifiers(astNode.init, onIdentifier);
    return;
  }

  if (type === 'FunctionDeclaration' || type === 'ClassDeclaration') {
    walkExpressionIdentifiers(astNode.superClass, onIdentifier);
    walkExpressionIdentifiers(astNode.body, onIdentifier);
    return;
  }

  if (type === 'LabeledStatement') {
    walkExpressionIdentifiers(astNode.body, onIdentifier);
    return;
  }

  for (const [key, value] of Object.entries(astNode)) {
    if (
      key === 'type' ||
      key === 'start' ||
      key === 'end' ||
      key === 'loc' ||
      key === 'typeAnnotation' ||
      key === 'typeParameters' ||
      key === 'returnType' ||
      key === 'superTypeParameters'
    ) {
      continue;
    }
    walkExpressionIdentifiers(value, onIdentifier);
  }
}

/**
 * Walks a Svelte template fragment collecting identifiers only inside executable
 * expressions (never inside template text nodes, comments, or string literals).
 */
function walkTemplateIdentifiers(node: unknown, onIdentifier: (name: string) => void): void {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) {
      walkTemplateIdentifiers(item, onIdentifier);
    }
    return;
  }

  const astNode = node as Record<string, unknown>;
  const type = astNode.type;
  if (typeof type !== 'string') return;

  if (type === 'Text' || type === 'Comment' || type === 'Style') return;

  if (
    type === 'ExpressionTag' ||
    type === 'BindDirective' ||
    type === 'OnDirective' ||
    type === 'UseDirective' ||
    type === 'TransitionDirective' ||
    type === 'AnimateDirective' ||
    type === 'StyleDirective' ||
    type === 'ClassDirective' ||
    type === 'SpreadAttribute' ||
    type === 'RenderTag' ||
    type === 'HtmlTag' ||
    type === 'DebugTag'
  ) {
    walkExpressionIdentifiers(astNode.expression, onIdentifier);
    walkExpressionIdentifiers(astNode.arguments, onIdentifier);
    return;
  }

  if (type === 'IfBlock') {
    walkExpressionIdentifiers(astNode.test, onIdentifier);
    walkTemplateIdentifiers(astNode.consequent, onIdentifier);
    walkTemplateIdentifiers(astNode.alternate, onIdentifier);
    return;
  }

  if (type === 'EachBlock') {
    walkExpressionIdentifiers(astNode.expression, onIdentifier);
    walkExpressionIdentifiers(astNode.key, onIdentifier);
    walkTemplateIdentifiers(astNode.body, onIdentifier);
    walkTemplateIdentifiers(astNode.fallback, onIdentifier);
    return;
  }

  if (type === 'AwaitBlock') {
    walkExpressionIdentifiers(astNode.expression, onIdentifier);
    walkTemplateIdentifiers(astNode.pending, onIdentifier);
    walkTemplateIdentifiers(astNode.then, onIdentifier);
    walkTemplateIdentifiers(astNode.catch, onIdentifier);
    return;
  }

  if (type === 'KeyBlock') {
    walkExpressionIdentifiers(astNode.expression, onIdentifier);
    walkTemplateIdentifiers(astNode.fragment, onIdentifier);
    return;
  }

  if (type === 'SvelteComponent' || type === 'SvelteElement') {
    walkExpressionIdentifiers(astNode.expression, onIdentifier);
    walkExpressionIdentifiers(astNode.tag, onIdentifier);
  }

  for (const [key, value] of Object.entries(astNode)) {
    if (key === 'type' || key === 'start' || key === 'end' || key === 'loc') continue;
    walkTemplateIdentifiers(value, onIdentifier);
  }
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripJsComments(source: string): string {
  return source.replace(
    /("(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    (_match, literal: string | undefined) => literal ?? ''
  );
}

/**
 * Checks whether an identifier is already imported or declared in any `<script>` block.
 */
export function isAlreadyDeclaredOrImported(code: string, name: string): boolean {
  const escaped = escapeRegExp(name);
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(code)) !== null) {
    const scriptBody = stripJsComments(match[1]);

    const importRegex = new RegExp(
      `import\\s+(?:type\\s+)?(?:\\*\\s+as\\s+${escaped}\\b|\\{[^}]*\\b${escaped}\\b[^}]*\\}|${escaped}\\b(?:\\s*,\\s*(?:\\{[^}]*\\}|\\*\\s+as\\s+\\w+))?)\\s+from\\b`
    );
    if (importRegex.test(scriptBody)) return true;

    const declRegex = new RegExp(
      `(?:const|let|var|function|class|type|interface)\\s+${escaped}\\b`
    );
    if (declRegex.test(scriptBody)) return true;
  }

  return false;
}

interface SwitchbackScriptImports {
  /** Maps local imported identifier -> canonical Switchback export name (e.g. `PrimaryBtn -> 'Button'`). */
  named: Map<string, string>;
  /** Set of namespace identifiers imported from Switchback (e.g. `import * as SB from 'switchback-ui'`). */
  namespaces: Set<string>;
}

/**
 * Parses explicit runtime imports from `'switchback-ui'` (and `'switchback-ui/rich-text'`)
 * inside `<script>` blocks so `defaults` apply to explicit & aliased Switchback imports
 * without ever touching unrelated local components that happen to share a name.
 */
function collectSwitchbackScriptImports(code: string): SwitchbackScriptImports {
  const named = new Map<string, string>();
  const namespaces = new Set<string>();

  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let scriptMatch: RegExpExecArray | null;

  while ((scriptMatch = scriptRegex.exec(code)) !== null) {
    const body = stripJsComments(scriptMatch[1]);

    // Named imports: import { Button, IconButton as CloseBtn, type ButtonProps } from 'switchback-ui'
    const namedImportRe = /import\s+(type\s+)?\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g;
    let m: RegExpExecArray | null;
    while ((m = namedImportRe.exec(body)) !== null) {
      if (m[1]) continue; // import type { ... }
      if (!SWITCHBACK_PKG_RE.test(m[3])) continue;

      for (const rawSpec of m[2].split(',')) {
        const spec = rawSpec.trim();
        if (!spec || spec.startsWith('type ')) continue;
        const specMatch = spec.match(/^([A-Za-z_$]\w*)(?:\s+as\s+([A-Za-z_$]\w*))?$/);
        if (!specMatch) continue;
        const exported = specMatch[1];
        const local = specMatch[2] ?? exported;
        named.set(local, exported);
      }
    }

    // Namespace imports: import * as SB from 'switchback-ui'
    const nsImportRe = /import\s+(type\s+)?\*\s+as\s+([A-Za-z_$]\w*)\s+from\s+['"]([^'"]+)['"]/g;
    while ((m = nsImportRe.exec(body)) !== null) {
      if (m[1]) continue;
      if (!SWITCHBACK_PKG_RE.test(m[3])) continue;
      namespaces.add(m[2]);
    }
  }

  return { named, namespaces };
}

function normalizeDefaultClass(value: unknown): string | null {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (Array.isArray(value)) {
    const joined = value
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .map((item) => item.trim())
      .join(' ');
    return joined.length > 0 ? joined : null;
  }
  return null;
}

function formatPropValue(value: unknown): string | null {
  if (value === undefined) return null;
  if (typeof value === 'string') return JSON.stringify(value);
  return `{${JSON.stringify(value)}}`;
}

function collectDefaultPropEdits(
  code: string,
  node: AstNode,
  defaults: Record<string, unknown> | undefined
): TextEdit[] {
  if (!defaults || !node.name) return [];

  const attrs = node.attributes ?? [];
  const explicitNames = new Set<string>();
  let existingClassAttr: AstAttribute | undefined;

  for (const attr of attrs) {
    if (
      (attr.type === 'Attribute' || attr.type === 'BindDirective') &&
      typeof attr.name === 'string'
    ) {
      explicitNames.add(attr.name);
      if (attr.type === 'Attribute' && attr.name === 'class') {
        existingClassAttr = attr;
      }
    }
  }

  const edits: TextEdit[] = [];
  const propStrings: string[] = [];

  for (const [key, value] of Object.entries(defaults)) {
    if (value === undefined) continue;

    if (key === 'class') {
      const defaultClass = normalizeDefaultClass(value);
      if (!defaultClass) continue;

      if (!existingClassAttr) {
        propStrings.push(`class=${JSON.stringify(defaultClass)}`);
        continue;
      }

      // Prepend default class BEFORE the per-instance class prop so final DOM order is:
      // component-defined classes -> Vite-injected default class -> prop-passed class
      const attrVal = existingClassAttr.value;

      if (attrVal === true || (Array.isArray(attrVal) && attrVal.length === 0)) {
        edits.push({
          start: existingClassAttr.start,
          end: existingClassAttr.end,
          text: `class=${JSON.stringify(defaultClass)}`
        });
      } else if (Array.isArray(attrVal) && attrVal.length > 0) {
        const allText = attrVal.every(
          (part) => part && typeof part === 'object' && (part as AstNode).type === 'Text'
        );
        if (allText) {
          const rawText = attrVal
            .map((part) =>
              String(
                (part as { data?: string; raw?: string }).raw ??
                  (part as { data?: string }).data ??
                  ''
              )
            )
            .join('');
          edits.push({
            start: existingClassAttr.start,
            end: existingClassAttr.end,
            text: `class=${JSON.stringify(`${defaultClass} ${rawText}`.trim())}`
          });
        } else {
          const firstPart = attrVal[0] as AstNode;
          edits.push({
            start: firstPart.start,
            end: firstPart.start,
            text: `${defaultClass} `
          });
        }
      } else if (
        attrVal &&
        typeof attrVal === 'object' &&
        (attrVal as AstNode).type === 'ExpressionTag' &&
        (attrVal as AstNode).expression
      ) {
        const expr = (attrVal as AstNode).expression!;
        const exprSource = code.slice(expr.start, expr.end).trim();
        edits.push({
          start: existingClassAttr.start,
          end: existingClassAttr.end,
          text: `class={[${JSON.stringify(defaultClass)}, ${exprSource}]}`
        });
      }
      continue;
    }

    if (explicitNames.has(key)) continue;

    const formatted = formatPropValue(value);
    if (formatted !== null) {
      propStrings.push(`${key}=${formatted}`);
    }
  }

  if (propStrings.length > 0) {
    const tagNameEnd = node.start + 1 + node.name.length;
    edits.push({
      start: tagNameEnd,
      end: tagNameEnd,
      text: ` ${propStrings.join(' ')}`
    });
  }

  return edits;
}

/**
 * Transforms a `.svelte` file by:
 * 1. Auto-importing opt-in prefixed Switchback components (e.g. `<SButton>`, `<SIconButton>`,
 *    `<SDebug>`, `<SDialog.Root>`) when `options.autoImportPrefix` is enabled.
 * 2. Injecting compile-time default props configured in `options.defaults` for both
 *    explicit Switchback imports (`<IconButton>`, aliased imports) and auto-imported tags,
 *    while prepending default `class` values before any per-instance `class` prop.
 */
export function transformSvelteCode(
  code: string,
  id: string,
  components: Map<string, SwitchbackComponentSource>,
  options: ResolvedComponentsOptions
): { code: string; map: V3SourceMap } | null {
  const prefix = options.autoImportPrefix;
  const hasDefaults = Object.keys(options.defaults).length > 0;
  if (prefix === false && !hasDefaults) return null;

  const { ast, parsedScripts } = parseTemplateAst(code);
  const scriptImports = collectSwitchbackScriptImports(code);

  const edits: TextEdit[] = [];
  const neededAutoImports = new Map<string, SwitchbackComponentSource>();

  const resolveCanonicalName = (tagName: string): string | null => {
    const dotIndex = tagName.indexOf('.');
    const root = dotIndex === -1 ? tagName : tagName.slice(0, dotIndex);
    const suffix = dotIndex === -1 ? '' : tagName.slice(dotIndex);

    // 1. Explicit named/aliased import from 'switchback-ui' (or 'switchback-ui/rich-text')
    const explicitCanonical = scriptImports.named.get(root);
    if (explicitCanonical) {
      return `${explicitCanonical}${suffix}`;
    }

    // 2. Explicit namespace import (e.g. `import * as SB from 'switchback-ui'` -> `<SB.IconButton>`)
    if (dotIndex !== -1 && scriptImports.namespaces.has(root)) {
      return tagName.slice(dotIndex + 1);
    }

    // 3. Opt-in prefixed auto-import (e.g. `<SIconButton>` or `<SDialog.Root>`)
    if (prefix !== false && root.startsWith(prefix) && root.length > prefix.length) {
      const compName = root.slice(prefix.length);
      const comp = components.get(compName);
      if (comp && !isAlreadyDeclaredOrImported(code, root)) {
        neededAutoImports.set(comp.name, comp);
        return `${comp.name}${suffix}`;
      }
    }

    return null;
  };

  walkAst(ast.fragment, (node) => {
    if (node.type !== 'Component' || !node.name) return;

    const canonicalName = resolveCanonicalName(node.name);
    if (!canonicalName || !hasDefaults) return;

    const defaults = options.defaults[canonicalName];
    if (defaults) {
      edits.push(...collectDefaultPropEdits(code, node, defaults));
    }
  });

  // Also collect prefixed component identifier references inside scripts & template expressions
  // (e.g. `const Comp = SButton` or `this={SButton}`), ignoring text, comments, strings, styles, and `.prop`
  if (prefix !== false && components.size > 0) {
    const recordIdentifier = (ident: string) => {
      if (!ident.startsWith(prefix) || ident.length <= prefix.length) return;
      const compName = ident.slice(prefix.length);
      const comp = components.get(compName);
      if (comp && !isAlreadyDeclaredOrImported(code, ident)) {
        neededAutoImports.set(comp.name, comp);
      }
    };

    if (parsedScripts) {
      walkExpressionIdentifiers(ast.instance?.content, recordIdentifier);
      walkExpressionIdentifiers(ast.module?.content, recordIdentifier);
    } else {
      const prefixedRe = new RegExp(`(?<!\\.)\\b${escapeRegExp(prefix)}([A-Z]\\w*)\\b`, 'g');
      const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
      let scriptMatch: RegExpExecArray | null;
      while ((scriptMatch = scriptRegex.exec(code)) !== null) {
        const cleanedScript = stripJsCommentsAndStrings(scriptMatch[1]);
        for (const match of cleanedScript.matchAll(prefixedRe)) {
          recordIdentifier(match[0]);
        }
      }
    }

    walkTemplateIdentifiers(ast.fragment, recordIdentifier);
  }

  if (neededAutoImports.size > 0 && prefix !== false) {
    const byPackage = new Map<string, SwitchbackComponentSource[]>();
    for (const comp of neededAutoImports.values()) {
      const list = byPackage.get(comp.from) ?? [];
      list.push(comp);
      byPackage.set(comp.from, list);
    }

    const importLines: string[] = [];
    for (const pkg of Array.from(byPackage.keys()).sort((a, b) => a.localeCompare(b))) {
      const sorted = (byPackage.get(pkg) ?? []).sort((a, b) => a.name.localeCompare(b.name));
      const specifiers = sorted.map((c) => `${c.name} as ${prefix}${c.name}`).join(', ');
      importLines.push(`import { ${specifiers} } from '${pkg}';`);
    }

    const injection = importLines.join('\n  ');
    if (ast.instance?.content) {
      edits.push({
        start: ast.instance.content.start,
        end: ast.instance.content.start,
        text: `\n  ${injection}\n`
      });
    } else if (ast.module?.content) {
      edits.push({
        start: ast.module.content.start,
        end: ast.module.content.start,
        text: `\n  ${injection}\n`
      });
    } else {
      edits.push({
        start: 0,
        end: 0,
        text: `<script>\n  ${injection}\n</script>\n\n`
      });
    }
  }

  if (edits.length === 0) return null;

  // Apply edits back-to-front so earlier offsets remain valid
  edits.sort((a, b) => b.start - a.start || b.end - a.end);

  let transformed = code;
  for (const edit of edits) {
    transformed = transformed.slice(0, edit.start) + edit.text + transformed.slice(edit.end);
  }

  return { code: transformed, map: buildSourceMap(code, edits, id) };
}
