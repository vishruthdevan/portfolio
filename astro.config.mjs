// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { remarkPostStats } from './src/plugins/remark-post-stats.mjs';

export default defineConfig({
  site: 'https://vishruth.dev',
  // URLs end in a slash: /posts/amidst/
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    // remark/rehype pipeline (smart quotes and GFM are on by default).
    processor: unified({
      remarkPlugins: [remarkPostStats],
    }),
  },
});
