import type { LayoutServerLoad } from './$types';

const docMarkdown = import.meta.glob('/src/routes/docs/**/+page.md', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>;

const pageStatusByHref: Record<string, string> = {};
for (const [filePath, source] of Object.entries(docMarkdown)) {
  const href = filePath.replace(/^\/src\/routes/, '').replace(/\/\+page\.md$/, '');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const statusMatch = frontmatter?.[1].match(/^status:\s*(.+)$/m);
  if (statusMatch) {
    pageStatusByHref[href] = statusMatch[1].trim();
  }
}

export const load: LayoutServerLoad = () => {
  return {
    pageStatusByHref
  };
};
