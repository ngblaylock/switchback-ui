import { beforeEach, describe, expect, it } from 'vitest';
import { BUILTIN_ICONS } from '../src/lib/icons/builtins.js';
import { extractIconFromCollection, type IconifyCollectionData } from '../src/lib/icons/extract.js';
import {
  configureIcons,
  registerIcons,
  resolveIcon,
  resolveQualifiedIconName
} from '../src/lib/icons/registry.svelte.js';
import { sanitizeSvgBody } from '../src/lib/icons/sanitize.js';
import {
  createIconsPlugin,
  isValidIconPrefix,
  isValidQualifiedIconName,
  parseSvgString
} from '../src/lib/vite/icons.js';

describe('extractIconFromCollection', () => {
  const collection: IconifyCollectionData = {
    width: 24,
    height: 24,
    icons: {
      arrow: { body: '<path d="M0 0"/>' },
      flipped: { body: '<path d="M1 1"/>', hFlip: true, rotate: 1 }
    },
    aliases: {
      'arrow-left': { parent: 'arrow', hFlip: true },
      'arrow-double': { parent: 'arrow-left', vFlip: true, rotate: 2, width: 32 },
      'cancel-flip': { parent: 'flipped', hFlip: true, rotate: 3 },
      'cycle-a': { parent: 'cycle-b' },
      'cycle-b': { parent: 'cycle-a' }
    }
  };

  it('extracts direct icons using collection defaults', () => {
    expect(extractIconFromCollection(collection, 'arrow')).toEqual({
      body: '<path d="M0 0"/>',
      width: 24,
      height: 24
    });
  });

  it('resolves alias chains and merges flips, rotations, and viewBox overrides', () => {
    expect(extractIconFromCollection(collection, 'arrow-double')).toEqual({
      body: '<path d="M0 0"/>',
      width: 32,
      height: 24,
      hFlip: true,
      vFlip: true,
      rotate: 2
    });

    // Double hFlip cancels out and rotate (1 + 3) % 4 === 0
    expect(extractIconFromCollection(collection, 'cancel-flip')).toEqual({
      body: '<path d="M1 1"/>',
      width: 24,
      height: 24
    });
  });

  it('returns null for cyclic aliases and missing icons', () => {
    expect(extractIconFromCollection(collection, 'cycle-a')).toBeNull();
    expect(extractIconFromCollection(collection, 'missing')).toBeNull();
  });
});

describe('icon registry resolution & slot precedence', () => {
  beforeEach(() => {
    configureIcons({
      defaultSet: undefined,
      runtimeFallback: false,
      slots: {},
      usePresetSlots: true
    });
  });

  it('resolves built-in slots, explicit registrations, and inline IconData', () => {
    expect(resolveIcon('close')).toEqual(BUILTIN_ICONS.close);

    const inline = { body: '<circle cx="12" cy="12" r="4"/>', width: 24, height: 24 };
    expect(resolveIcon(inline)).toBe(inline);

    registerIcons({ 'custom-logo': inline });
    expect(resolveIcon('custom-logo')).toBe(inline);
  });

  it('respects explicit prefix:name, slot overrides, and preset mapping precedence', () => {
    const customClose = { body: '<path d="close"/>', width: 24, height: 24 };
    const presetClose = { body: '<path d="preset"/>', width: 24, height: 24 };
    const mdiHome = { body: '<path d="mdi-home"/>', width: 24, height: 24 };

    registerIcons({
      'tabler:x': presetClose,
      'tabler:circle-x': customClose,
      'mdi:home': mdiHome
    });

    configureIcons({ defaultSet: 'tabler', usePresetSlots: true });
    expect(resolveQualifiedIconName('close')).toBe('tabler:x');
    expect(resolveIcon('close')).toEqual(presetClose);
    expect(resolveIcon('mdi:home')).toEqual(mdiHome);

    configureIcons({ slots: { close: 'circle-x' } });
    expect(resolveQualifiedIconName('close')).toBe('tabler:circle-x');
    expect(resolveIcon('close')).toEqual(customClose);
  });
});

describe('parseSvgString', () => {
  it('extracts viewBox dimensions and inner SVG body', () => {
    const parsed = parseSvgString(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 4 20 18"><circle cx="12" cy="12" r="6"/></svg>'
    );
    expect(parsed).toEqual({
      body: '<circle cx="12" cy="12" r="6"/>',
      left: 2,
      top: 4,
      width: 20,
      height: 18
    });
  });

  it('falls back to width/height attributes when viewBox is absent', () => {
    const parsed = parseSvgString('<svg width="16" height="32"><path d="M0 0"/></svg>');
    expect(parsed).toEqual({
      body: '<path d="M0 0"/>',
      width: 16,
      height: 32
    });
  });
});

describe('dev icon path traversal protection', () => {
  it('validates icon prefixes and qualified icon names strictly', () => {
    expect(isValidIconPrefix('tabler')).toBe(true);
    expect(isValidIconPrefix('fa6-solid')).toBe(true);
    expect(isValidIconPrefix('../etc')).toBe(false);
    expect(isValidIconPrefix('foo/bar')).toBe(false);
    expect(isValidIconPrefix('foo\\bar')).toBe(false);
    expect(isValidIconPrefix('.hidden')).toBe(false);

    expect(isValidQualifiedIconName('tabler:home')).toBe(true);
    expect(isValidQualifiedIconName('fa6-solid:arrow-right')).toBe(true);
    expect(isValidQualifiedIconName('../../../etc/passwd:foo')).toBe(false);
    expect(isValidQualifiedIconName('tabler:../../secret')).toBe(false);
    expect(isValidQualifiedIconName('tabler:home?extra=1')).toBe(false);
    expect(isValidQualifiedIconName('no-colon')).toBe(false);
  });

  it('rejects path traversal requests with HTTP 400 in /__switchback/icon middleware', async () => {
    const plugin = createIconsPlugin({ devApi: false });
    let handler:
      | ((
          req: { url?: string },
          res: { end: (body?: string) => void; setHeader: () => void; statusCode: number }
        ) => Promise<void> | void)
      | undefined;

    const server = {
      middlewares: {
        use(_route: string, fn: typeof handler) {
          handler = fn;
        }
      }
    };

    const configureServer = plugin.configureServer as ((srv: typeof server) => void) | undefined;
    configureServer?.(server);
    expect(handler).toBeTypeOf('function');

    const res = {
      statusCode: 200,
      body: '',
      setHeader() {},
      end(body?: string) {
        this.body = body ?? '';
      }
    };

    await handler?.({ url: '/?name=../../../foo:bar' }, res);
    expect(res.statusCode).toBe(400);
    expect(res.body).toBe('Invalid icon name');
  });
});

describe('sanitizeSvgBody', () => {
  it('strips active elements, event handlers, and dangerous URI schemes while keeping safe SVG', () => {
    const dirty =
      '<!-- comment --><script>alert(1)</script><foreignObject><div>x</div></foreignObject>' +
      '<iframe src="https://evil.example"></iframe>' +
      '<path d="M0 0" onload="alert(1)" onClick=\'evil()\'/>' +
      '<a href="javascript:alert(1)" xlink:href="data:text/html;base64,abc"><use href="#clip0"/></a>';

    const clean = sanitizeSvgBody(dirty);
    expect(clean).not.toMatch(/<script/i);
    expect(clean).not.toMatch(/<foreignObject/i);
    expect(clean).not.toMatch(/<iframe/i);
    expect(clean).not.toMatch(/onload/i);
    expect(clean).not.toMatch(/onclick/i);
    expect(clean).not.toMatch(/javascript:/i);
    expect(clean).not.toMatch(/data:/i);
    expect(clean).toContain('<path d="M0 0"/>');
    expect(clean).toContain('<use href="#clip0"/>');
  });
});
