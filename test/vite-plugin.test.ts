import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createComponentsPlugin } from '../src/lib/vite/components.js';
import {
  extractExportedComponentNames,
  generateDeclarationContent,
  isAlreadyDeclaredOrImported,
  resolveComponentsOptions,
  resolveTypeList,
  scanSwitchbackComponents,
  switchback,
  transformSvelteCode,
  writeDeclarationFile
} from '../src/lib/vite/index.js';
import type {
  ResolvedComponentsOptions,
  SwitchbackComponentSource
} from '../src/lib/vite/index.js';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');
const SRC_LIB_DIR = path.join(REPO_ROOT, 'src', 'lib');

function makeComponents(): Map<string, SwitchbackComponentSource> {
  return scanSwitchbackComponents(REPO_ROOT, { richText: true }, SRC_LIB_DIR);
}

describe('extractExportedComponentNames & scanSwitchbackComponents', () => {
  it('extracts PascalCase components and namespaces while ignoring types, Props, and ALL_CAPS', () => {
    const sample = `
      export { default as Button } from './Button.svelte';
      export { default as IconButton } from './IconButton.svelte';
      export * as Dialog from './dialog/index.js';
      export { BUILTIN_ICONS, ICON_SLOT_PRESETS } from './icons/index.js';
      export { configureIcons, type ButtonProps } from './types.js';
      export type { ThemeName } from './config.js';
      export type ButtonColor = string;
    `;
    const names = extractExportedComponentNames(sample);
    expect(Array.from(names).sort()).toEqual(['Button', 'Dialog', 'IconButton']);
  });

  it('scans all Switchback UI components (including dev helpers) from src/lib', () => {
    const comps = makeComponents();
    expect(comps.has('Button')).toBe(true);
    expect(comps.has('Card')).toBe(true);
    expect(comps.has('IconButton')).toBe(true);
    expect(comps.has('Container')).toBe(true);
    expect(comps.has('Divider')).toBe(true);
    expect(comps.has('Hstack')).toBe(true);
    expect(comps.has('Vstack')).toBe(true);
    expect(comps.has('Row')).toBe(true);
    expect(comps.has('Spacer')).toBe(true);
    expect(comps.has('Col')).toBe(true);
    expect(comps.has('Icon')).toBe(true);
    expect(comps.has('Debug')).toBe(true);
    expect(comps.has('DevMqHelper')).toBe(true);
    expect(comps.has('DevNote')).toBe(true);
    expect(comps.has('DevToolbar')).toBe(true);

    // Non-component constants and functions must not be included
    expect(comps.has('BUILTIN_ICONS')).toBe(false);
    expect(comps.has('ICON_SLOT_PRESETS')).toBe(false);
    expect(comps.has('configureIcons')).toBe(false);
    expect(comps.has('configureLocale')).toBe(false);

    expect(comps.get('Button')).toEqual({
      from: 'switchback-ui',
      name: 'Button',
      typeImport: "typeof import('switchback-ui').Button"
    });
    expect(comps.get('Debug')).toEqual({
      from: 'switchback-ui',
      name: 'Debug',
      typeImport: "typeof import('switchback-ui').Debug"
    });
  });
});

describe('resolveTypeList', () => {
  const defaults = ['a', 'b', 'c'] as const;

  it('supports array shorthand as extend', () => {
    const res = resolveTypeList(defaults, ['d', 'b']);
    expect(res.finalValues).toEqual(['a', 'b', 'c', 'd']);
    expect(res.added).toEqual(['d']);
    expect(res.excluded).toEqual([]);
  });

  it('supports extend and exclude together', () => {
    const res = resolveTypeList(defaults, { extend: ['d'], exclude: ['b'] });
    expect(res.finalValues).toEqual(['a', 'c', 'd']);
    expect(res.added).toEqual(['d']);
    expect(res.excluded).toEqual(['b']);
  });

  it('supports replace (optionally combined with extend/exclude)', () => {
    const res = resolveTypeList(defaults, {
      replace: ['x', 'y'],
      extend: ['z'],
      exclude: ['y']
    });
    expect(res.finalValues).toEqual(['x', 'z']);
    expect(res.added).toEqual(['x', 'z']);
    expect(res.excluded).toEqual(['a', 'b', 'c']);
  });
});

describe('generateDeclarationContent & writeDeclarationFile', () => {
  it('emits SwitchbackTypeOverrides for extend, replace, exclude, and allowArbitrary', () => {
    const comps = makeComponents();
    const options = resolveComponentsOptions({
      autoImport: true,
      types: {
        colors: { extend: ['tertiary'], exclude: ['info'] },
        themes: ['high-contrast'],
        breakpoints: { extend: ['2xl', 'xs'], exclude: ['xxl'] },
        spacers: { replace: [0, 1, 2, 3, 4] },
        gridColumns: 16,
        rowCols: 8,
        icons: { replace: ['home', 'close'] }
      }
    });

    const dts = generateDeclarationContent(comps, options);

    expect(dts).toContain("declare module 'switchback-ui'");
    expect(dts).toContain('interface SwitchbackTypeOverrides');
    // 'xs' is stripped from Breakpoint since BreakpointKey always includes 'xs'
    expect(dts).toContain("breakpoint: 'sm' | 'md' | 'lg' | 'xl' | '2xl';");
    expect(dts).toContain(
      "color: 'accent' | 'brand' | 'danger' | 'success' | 'warning' | 'tertiary';"
    );
    expect(dts).toContain("theme: 'dark' | 'light' | 'high-contrast';");
    expect(dts).toContain('spacer: 0 | 1 | 2 | 3 | 4;');
    expect(dts).toContain(
      'colSpan: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;'
    );
    expect(dts).toContain(
      'colOffset: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;'
    );
    expect(dts).toContain('rowCols: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;');
    expect(dts).toContain("icon: 'home' | 'close';");
    expect(dts).not.toContain('(string & {})');

    // Auto-import globals
    expect(dts).toContain('declare global {');
    expect(dts).toContain("const SButton: typeof import('switchback-ui').Button;");
    expect(dts).toContain("const SIconButton: typeof import('switchback-ui').IconButton;");
    expect(dts).toContain("const SDebug: typeof import('switchback-ui').Debug;");
  });

  it('preserves built-in IconSlotName values when types.icons extends defaults and allows replace', () => {
    const extendedOptions = resolveComponentsOptions({
      types: {
        icons: ['home']
      }
    });
    const extendedDts = generateDeclarationContent(new Map(), extendedOptions);
    expect(extendedDts).toContain("'bug'");
    expect(extendedDts).toContain("'close'");
    expect(extendedDts).toContain("'tools'");
    expect(extendedDts).toContain("'home'");

    const replacedOptions = resolveComponentsOptions({
      types: {
        icons: { replace: ['home', 'close'] }
      }
    });
    const replacedDts = generateDeclarationContent(new Map(), replacedOptions);
    expect(replacedDts).toContain("icon: 'home' | 'close';");
    expect(replacedDts).not.toContain("'bug'");
  });

  it('appends (string & {}) when allowArbitrary is true and omits icon unless configured', () => {
    const options = resolveComponentsOptions({
      types: {
        allowArbitrary: true,
        colors: { extend: ['tertiary'] }
      }
    });

    const dts = generateDeclarationContent(new Map(), options);
    expect(dts).toContain(
      "color: 'accent' | 'brand' | 'danger' | 'info' | 'success' | 'warning' | 'tertiary' | (string & {});"
    );
    expect(dts).toContain("theme: 'dark' | 'light' | (string & {});");
    expect(dts).not.toContain('icon:');
    expect(dts).not.toContain('declare global');
  });

  it('supports custom autoImport prefix and omits SwitchbackTypeOverrides when types is undefined', () => {
    const comps = makeComponents();
    const options = resolveComponentsOptions({
      autoImport: { prefix: 'Sb' }
    });

    const dts = generateDeclarationContent(comps, options);
    expect(dts).not.toContain('SwitchbackTypeOverrides');
    expect(dts).toContain("const SbButton: typeof import('switchback-ui').Button;");
    expect(dts).toContain("const SbIconButton: typeof import('switchback-ui').IconButton;");
  });

  it('does not write any .d.ts file when neither autoImport nor types is configured', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sb-dts-'));
    try {
      const options = resolveComponentsOptions({
        defaults: { IconButton: { variant: 'ghost' } }
      });
      expect(options.dts).toBe(false);
      expect(writeDeclarationFile(tmpDir, makeComponents(), options)).toBe(false);
      expect(fs.existsSync(path.join(tmpDir, 'src', 'switchback.d.ts'))).toBe(false);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('writes .d.ts only when content changes', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sb-dts-'));
    try {
      const comps = makeComponents();
      const options = resolveComponentsOptions({ autoImport: true });
      expect(writeDeclarationFile(tmpDir, comps, options)).toBe(true);
      expect(fs.existsSync(path.join(tmpDir, 'src', 'switchback.d.ts'))).toBe(true);
      expect(writeDeclarationFile(tmpDir, comps, options)).toBe(false);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

describe('transformSvelteCode — autoImport', () => {
  const comps = makeComponents();

  it('auto-imports S* components into files with or without a <script> block', () => {
    const options = resolveComponentsOptions({ autoImport: true });

    const noScript = `<SHstack gap={2}>\n  <SButton color="brand">Save</SButton>\n  <SDebug data={{ ok: true }} />\n</SHstack>`;
    const res = transformSvelteCode(noScript, 'Page.svelte', comps, options);
    expect(res).not.toBeNull();
    expect(res!.code).toContain(
      "import { Button as SButton, Debug as SDebug, Hstack as SHstack } from 'switchback-ui';"
    );

    const withScript = `<script lang="ts">\n  let count = $state(0);\n</script>\n<SButton onclick={() => count++}>{count}</SButton>`;
    const res2 = transformSvelteCode(withScript, 'Counter.svelte', comps, options);
    expect(res2).not.toBeNull();
    expect(res2!.code).toContain("import { Button as SButton } from 'switchback-ui';");
    expect(res2!.code).toContain('let count = $state(0);');
  });

  it('supports custom autoImport prefixes, dynamic script references, and emits a v3 source map', () => {
    const options = resolveComponentsOptions({ autoImport: { prefix: 'Sb' } });
    const src = `<script lang="ts">\n  const Comp = SbButton;\n</script>\n<Comp>Hi</Comp>`;
    const res = transformSvelteCode(src, 'Dyn.svelte', comps, options);
    expect(res).not.toBeNull();
    expect(res!.code).toContain("import { Button as SbButton } from 'switchback-ui';");
    expect(res!.map).not.toBeNull();
    expect(res!.map.version).toBe(3);
    expect(res!.map.sources).toEqual(['Dyn.svelte']);
    expect(res!.map.mappings.length).toBeGreaterThan(0);
  });

  it('does not falsely auto-import from prose text, strings, styles, or member accesses', () => {
    const options = resolveComponentsOptions({ autoImport: true });
    const src = `<script lang="ts">\n  const label = 'SButton';\n  const obj = { SIcon: 'x' };\n  const used = obj.SIcon;\n</script>\n<p>Mentioning SButton, SRow, and SCol in prose: {label} {used}</p>\n<style>\n  /* SDebug */\n  .SButton { color: red; }\n</style>`;
    expect(transformSvelteCode(src, 'NoFalsePositives.svelte', comps, options)).toBeNull();
  });

  it('skips identifiers that are already imported or declared locally', () => {
    const options = resolveComponentsOptions({ autoImport: true });
    const src = `<script lang="ts">\n  import SButton from './MyButton.svelte';\n  const SIcon = 'custom';\n</script>\n<SButton>Local</SButton>`;
    expect(isAlreadyDeclaredOrImported(src, 'SButton')).toBe(true);
    expect(isAlreadyDeclaredOrImported(src, 'SIcon')).toBe(true);
    expect(transformSvelteCode(src, 'Local.svelte', comps, options)).toBeNull();
  });

  it('handles compound dot-notation tags like <SDialog.Root>', () => {
    const extendedComps = new Map(comps);
    extendedComps.set('Dialog', {
      from: 'switchback-ui',
      name: 'Dialog',
      typeImport: "typeof import('switchback-ui').Dialog"
    });
    const options = resolveComponentsOptions({ autoImport: true });
    const src = `<SDialog.Root open><SDialog.Header>Title</SDialog.Header></SDialog.Root>`;
    const res = transformSvelteCode(src, 'Modal.svelte', extendedComps, options);
    expect(res).not.toBeNull();
    expect(res!.code).toContain("import { Dialog as SDialog } from 'switchback-ui';");
  });
});

describe('transformSvelteCode — defaults & class ordering', () => {
  const comps = makeComponents();
  const baseOptions: ResolvedComponentsOptions = resolveComponentsOptions({
    autoImport: true,
    defaults: {
      IconButton: {
        variant: 'ghost',
        class: 'rounded-pill'
      },
      Button: {
        color: 'brand',
        size: 'sm'
      }
    }
  });

  it('injects default props onto auto-imported <SIconButton> and prepends class before prop class', () => {
    const src = `<SIconButton icon="close" label="Close" class="ms-2" />`;
    const res = transformSvelteCode(src, 'Auto.svelte', comps, baseOptions);
    expect(res).not.toBeNull();
    expect(res!.code).toContain("import { IconButton as SIconButton } from 'switchback-ui';");
    expect(res!.code).toContain(
      '<SIconButton variant="ghost" icon="close" label="Close" class="rounded-pill ms-2" />'
    );
  });

  it('injects default props onto explicitly imported & aliased Switchback components without autoImport', () => {
    const noAutoImport = resolveComponentsOptions({
      defaults: {
        IconButton: {
          variant: 'ghost',
          class: 'rounded-pill'
        }
      }
    });

    const src = `<script lang="ts">\n  import { IconButton, IconButton as CloseBtn } from 'switchback-ui';\n</script>\n<IconButton icon="close" label="Close" />\n<CloseBtn icon="close" label="Dismiss" class="me-1" />`;
    const res = transformSvelteCode(src, 'Explicit.svelte', comps, noAutoImport);
    expect(res).not.toBeNull();
    expect(res!.code).toContain(
      '<IconButton variant="ghost" class="rounded-pill" icon="close" label="Close" />'
    );
    expect(res!.code).toContain(
      '<CloseBtn variant="ghost" icon="close" label="Dismiss" class="rounded-pill me-1" />'
    );
  });

  it('never touches unrelated local components with the same name', () => {
    const noAutoImport = resolveComponentsOptions({
      defaults: {
        IconButton: { variant: 'ghost', class: 'rounded-pill' }
      }
    });
    const src = `<script lang="ts">\n  import IconButton from './local/IconButton.svelte';\n</script>\n<IconButton icon="close" label="Close" />`;
    expect(transformSvelteCode(src, 'Unrelated.svelte', comps, noAutoImport)).toBeNull();
  });

  it('prepends default class cleanly across expression, array, and template class values', () => {
    const noAutoImport = resolveComponentsOptions({
      defaults: {
        IconButton: { variant: 'ghost', class: 'rounded-pill' }
      }
    });

    const exprSrc = `<script lang="ts">\n  import { IconButton } from 'switchback-ui';\n  let active = $state(false);\n</script>\n<IconButton icon="close" label="A" class={['ms-2', { active }]} />\n<IconButton icon="close" label="B" class="ms-2 {active ? 'fw-bold' : ''}" />`;
    const res = transformSvelteCode(exprSrc, 'Classes.svelte', comps, noAutoImport);
    expect(res).not.toBeNull();
    expect(res!.code).toContain(`class={["rounded-pill", ['ms-2', { active }]]}`);
    expect(res!.code).toContain(`class="rounded-pill ms-2 {active ? 'fw-bold' : ''}"`);
  });

  it('lets explicit props and bind directives override defaults and preserves SCSS offsets', () => {
    const src = `<script lang="ts">\n  import { IconButton } from 'switchback-ui';\n  let variant = $state<'solid' | 'ghost'>('solid');\n</script>\n\n<IconButton icon="close" label="Solid" variant="outline" />\n<IconButton icon="close" label="Bound" bind:variant />\n\n<style lang="scss">\n  $gap: 8px;\n  .wrap { gap: $gap; }\n</style>`;
    const res = transformSvelteCode(src, 'Override.svelte', comps, baseOptions);
    expect(res).not.toBeNull();
    expect(res!.code).toContain(
      '<IconButton class="rounded-pill" icon="close" label="Solid" variant="outline" />'
    );
    expect(res!.code).toContain(
      '<IconButton class="rounded-pill" icon="close" label="Bound" bind:variant />'
    );
    expect(res!.code).toContain('$gap: 8px;');
  });
});

describe('switchback() plugin assembly', () => {
  it('enables icons (defaulting to tabler) and devTools by default without enabling components plugin', () => {
    const plugins = switchback();
    const names = plugins.map((p) => p.name);
    expect(names).toEqual(['switchback-ui:dev-shiki', 'switchback-ui:icons']);
  });

  it('adds config and components plugins only when configured and allows icons: false', () => {
    const plugins = switchback({
      autoImport: true,
      icons: false,
      locale: 'fr-FR'
    });
    const names = plugins.map((p) => p.name);
    expect(names).toEqual([
      'switchback-ui:dev-shiki',
      'switchback-ui:config',
      'switchback-ui:components'
    ]);
  });

  it('transforms src/lib/components in consumer apps while skipping switchback-ui own sources', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sb-consumer-'));
    try {
      fs.writeFileSync(
        path.join(tmpDir, 'package.json'),
        JSON.stringify({ name: 'my-consumer-app', version: '1.0.0' })
      );

      const consumerPlugin = createComponentsPlugin({
        defaults: { Button: { variant: 'outline' } },
        dts: false
      });
      const configResolved = consumerPlugin.configResolved as
        ((cfg: { root: string }) => void) | undefined;
      const transform = consumerPlugin.transform as
        ((code: string, id: string) => { code: string } | null | undefined) | undefined;

      configResolved?.({ root: tmpDir });
      const sample = `<script lang="ts">\n  import { Button } from 'switchback-ui';\n</script>\n<Button>Save</Button>`;
      const consumerResult = transform?.(
        sample,
        path.join(tmpDir, 'src', 'lib', 'components', 'MyCard.svelte')
      );
      expect(consumerResult).not.toBeNull();
      expect(consumerResult?.code).toContain('<Button variant="outline">Save</Button>');

      // Inside switchback-ui itself, src/lib/components/ must still be skipped
      const selfPlugin = createComponentsPlugin({
        defaults: { Button: { variant: 'outline' } },
        dts: false
      });
      (selfPlugin.configResolved as ((cfg: { root: string }) => void) | undefined)?.({
        root: REPO_ROOT
      });
      const selfResult = (
        selfPlugin.transform as
          ((code: string, id: string) => { code: string } | null | undefined) | undefined
      )?.(sample, path.join(REPO_ROOT, 'src', 'lib', 'components', 'actions', 'Button.svelte'));
      expect(selfResult).toBeUndefined();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('validates autoImport.prefix, escapes dts literals, and blocks dts path traversal', () => {
    expect(() => resolveComponentsOptions({ autoImport: { prefix: '123Invalid' } })).toThrow(
      /Invalid autoImport\.prefix/
    );
    expect(() => resolveComponentsOptions({ autoImport: { prefix: 'S; alert(1)' } })).toThrow(
      /Invalid autoImport\.prefix/
    );

    const comps = makeComponents();
    const opts = resolveComponentsOptions({
      types: { colors: { extend: ["foo'bar\\baz\nqux"] } }
    });
    const dts = generateDeclarationContent(comps, opts);
    expect(dts).toContain("'foo\\'bar\\\\baz\\nqux'");

    const escapeOpts = resolveComponentsOptions({
      autoImport: true,
      dts: '../../outside-project.d.ts'
    });
    expect(() => writeDeclarationFile(REPO_ROOT, comps, escapeOpts)).toThrow(/Invalid dts path/);
  });
});
