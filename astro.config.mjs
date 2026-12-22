import { defineConfig } from 'astro/config';

const base = '/godbook';

export default defineConfig({
  site: 'https://youngduckcrab.github.io',
  base,
  trailingSlash: 'always',
});
