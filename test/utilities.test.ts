import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as sass from 'sass';
import { describe, expect, it } from 'vitest';

const scssDir = join(process.cwd(), 'src/lib/scss');

function compile(config = ''): string {
  const source = `@use 'index'${config ? ` with (${config})` : ''};`;
  return sass.compileString(source, { loadPaths: [scssDir] }).css;
}

/** Class names that appear in selectors (`.foo`, escaped `.md\:foo` unescaped to `md:foo`). */
function selectorClasses(css: string): Set<string> {
  const classes = new Set<string>();
  const preludeRe = /([^{}]+)\{/g;
  const classRe = /\.((?:\\.|[a-zA-Z0-9_-])+)/g;
  for (const match of css.matchAll(preludeRe)) {
    for (const cls of match[1].matchAll(classRe)) {
      classes.add(cls[1].replace(/\\(.)/g, '$1'));
    }
  }
  return classes;
}

function svelteFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return svelteFiles(path);
    return path.endsWith('.svelte') ? [path] : [];
  });
}

describe('components without utilities', () => {
  it('does not use utility classes inside library components', () => {
    const fullClasses = selectorClasses(compile());
    const noUtilitiesClasses = selectorClasses(compile('$enable-utilities: false'));
    const utilityOnly = new Set([...fullClasses].filter((cls) => !noUtilitiesClasses.has(cls)));

    const offenders: string[] = [];
    for (const file of svelteFiles(join(process.cwd(), 'src/lib'))) {
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(/class="([^"{}]+)"/g)) {
        for (const token of match[1].split(/\s+/)) {
          if (utilityOnly.has(token)) offenders.push(`${file}: ${token}`);
        }
      }
      for (const match of source.matchAll(/class=\{(\[[\s\S]*?\])\}/g)) {
        for (const strMatch of match[1].matchAll(/['"]([^'"]+)['"]/g)) {
          for (const token of strMatch[1].split(/\s+/)) {
            if (utilityOnly.has(token)) offenders.push(`${file}: ${token}`);
          }
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
