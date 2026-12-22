// [[concept-id]] or [[concept-id|표시할 글]] -> link to the concept page.
import { visit } from 'unist-util-visit';
import { loadConcepts, WIKILINK } from '../lib/content-index.mjs';

// Reading every concept takes seconds, so the table is shared by all files. Reading it once per file made
// the build time grow with the square of the number of concepts. The age limit is for the dev server,
// where titles change while it runs.
const MAX_AGE_MS = 60_000;
const RETRY_MS = 3_000;
let titles = null;
let loadedAt = 0;

function conceptTitles(maxAge = MAX_AGE_MS) {
  if (!titles || Date.now() - loadedAt > maxAge) {
    titles = new Map(loadConcepts().map((c) => [c.id, c.data?.title ?? c.id]));
    loadedAt = Date.now();
  }
  return titles;
}

export function remarkWikiLinks({ base = '' } = {}) {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index == null || !node.value.includes('[[')) return;
      const parts = [];
      let last = 0;
      for (const m of node.value.matchAll(WIKILINK)) {
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        const [, id, label] = m;
        // An unknown id may be a concept added after the table was read.
        const table = conceptTitles().has(id) ? titles : conceptTitles(RETRY_MS);
        const known = table.has(id);
        parts.push({
          type: 'link',
          url: `${base}/c/${id}/`,
          data: { hProperties: { class: known ? 'wikilink' : 'wikilink missing' } },
          children: [{ type: 'text', value: label ?? table.get(id) ?? id }],
        });
        last = m.index + m[0].length;
      }
      if (!parts.length) return;
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...parts);
      return index + parts.length;
    });
  };
}
