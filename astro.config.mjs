import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import { remarkBlocks } from './src/plugins/remark-blocks.mjs';
import { remarkWikiLinks } from './src/plugins/remark-wikilinks.mjs';
import { remarkDisplayMath } from './src/plugins/remark-display-math.mjs';
import { rehypeQuotesAroundMath } from './src/plugins/rehype-quotes-around-math.mjs';

const base = '/godbook';

export default defineConfig({
  site: 'https://youngduckcrab.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath, remarkDisplayMath, remarkDirective, remarkBlocks, [remarkWikiLinks, { base }]],
    rehypePlugins: [[rehypeKatex, { strict: false }], rehypeQuotesAroundMath],
  },
});
