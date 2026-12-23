// Turns the body of a content entry into HTML. Pages call this while they are generated, so the HTML of a page
// can be freed once the page is written. Astro's own render() bundles every entry as a JavaScript module that
// stays in memory until the build ends: with 2,700 concepts that took 14 GB and 40 minutes of bundling.
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import { remarkBlocks } from '../plugins/remark-blocks.mjs';
import { remarkWikiLinks } from '../plugins/remark-wikilinks.mjs';
import { remarkDisplayMath } from '../plugins/remark-display-math.mjs';
import { rehypeQuotesAroundMath } from '../plugins/rehype-quotes-around-math.mjs';

// Markdown reads the inside of `[[id|label]](note)` as an ordinary link to "note". The backslash keeps the bracket as text.
const escapeNoteAfterLink = (body) => body.replace(/(\[\[[a-z0-9-]+(?:\|[^\]]+)?\]\])\(/g, '$1\\(');

const titles = new Map();
let processor;

/** `concepts` is the concepts collection. It supplies the titles for [[links]]. */
export async function renderMarkdown(body, { concepts, base }) {
  if (titles.size !== concepts.length || import.meta.env.DEV) {
    titles.clear();
    for (const c of concepts) titles.set(c.id, c.data.title);
  }
  processor ??= createMarkdownProcessor({
    syntaxHighlight: false, // the content has no code blocks
    remarkPlugins: [remarkMath, remarkDisplayMath, remarkDirective, remarkBlocks, [remarkWikiLinks, { base, titles }]],
    rehypePlugins: [[rehypeKatex, { strict: false }], rehypeQuotesAroundMath],
  });
  return (await (await processor).render(escapeNoteAfterLink(body))).code;
}
