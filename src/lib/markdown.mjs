// Turns the body of a content entry into HTML. Pages call this while they are generated, so the HTML of a page
// can be freed once the page is written. Astro's own render() bundles every entry as a JavaScript module that
// stays in memory until the build ends: with 2,700 concepts that took 14 GB and 40 minutes of bundling.
// scripts/prerender.mjs renders all bodies on several cores before `astro build` and leaves the HTML in .cache/html.
// A body that is not in the cache (or a dev server) is rendered here, so the build works without the cache too.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import { remarkBlocks } from '../plugins/remark-blocks.mjs';
import { figureSources, remarkFigures } from '../plugins/remark-figures.mjs';
import { remarkWikiLinks } from '../plugins/remark-wikilinks.mjs';
import { remarkDisplayMath } from '../plugins/remark-display-math.mjs';
import { rehypeQuotesAroundMath } from '../plugins/rehype-quotes-around-math.mjs';

// Markdown reads the inside of `[[id|label]](note)` as an ordinary link to "note". The backslash keeps the bracket as text.
const escapeNoteAfterLink = (body) => body.replace(/(\[\[[a-z0-9-]+(?:\|[^\]]+)?\]\])\(/g, '$1\\(');

export const CACHE = path.join(process.cwd(), '.cache/html');

// The HTML depends on the body, the titles of the linked concepts, the code of its figures, the base path, this file, the plugins and the packages.
let version;
const codeVersion = () => {
  if (version) return version;
  const h = crypto.createHash('sha256');
  const plugins = fs.readdirSync('src/plugins').sort().map((f) => `src/plugins/${f}`);
  for (const f of ['package-lock.json', 'src/lib/markdown.mjs', ...plugins]) h.update(f).update('\0').update(fs.readFileSync(f)).update('\0');
  return (version = h.digest('hex'));
};
export function cacheFile(body, { titles, base }) {
  const linked = [...body.matchAll(/\[\[([a-z0-9-]+)/g)].map((m) => [m[1], titles.get(m[1]) ?? null]);
  return path.join(CACHE, crypto.createHash('sha256').update(JSON.stringify([codeVersion(), base, body.trim(), linked, ...figureSources(body)])).digest('hex') + '.gz');
}

let processor;
/** Renders without looking at the cache. `titles`: concept id → title, for [[links]]. */
export async function renderBody(body, { titles, base }) {
  processor ??= createMarkdownProcessor({
    syntaxHighlight: false, // the content has no code blocks
    remarkPlugins: [remarkMath, remarkDisplayMath, remarkDirective, remarkFigures, remarkBlocks, [remarkWikiLinks, { base, titles }]],
    rehypePlugins: [[rehypeKatex, { strict: false }], rehypeQuotesAroundMath],
  });
  return (await (await processor).render(escapeNoteAfterLink(body))).code;
}

const titles = new Map();

/** `concepts` is the concepts collection. It supplies the titles for [[links]]. */
export async function renderMarkdown(body, { concepts, base }) {
  if (titles.size !== concepts.length || import.meta.env.DEV) {
    titles.clear();
    for (const c of concepts) titles.set(c.id, c.data.title);
  }
  if (!import.meta.env.DEV) {
    const file = cacheFile(body, { titles, base });
    if (fs.existsSync(file)) return zlib.gunzipSync(fs.readFileSync(file)).toString('utf8');
  }
  return renderBody(body, { titles, base });
}
