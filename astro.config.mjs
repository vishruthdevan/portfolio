// @ts-check
import { defineConfig } from 'astro/config';
import { unified, rehypeHeadingIds } from '@astrojs/markdown-remark';
import { remarkPostStats } from './src/plugins/remark-post-stats.mjs';
import { rehypeHeadingAnchors } from './src/plugins/rehype-heading-anchors.mjs';
import { rehypeCourseLists } from './src/plugins/rehype-course-lists.mjs';
import { rehypeRoleLines } from './src/plugins/rehype-role-lines.mjs';

export default defineConfig({
  site: 'https://vishruth.dev',
  // Keep Hugo's URL shape: /posts/amidst/ etc.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    // remark/rehype pipeline (smart quotes and GFM are on by default).
    processor: unified({
      remarkPlugins: [remarkPostStats],
      // Heading ids must exist before the anchor plugin runs.
      rehypePlugins: [rehypeHeadingIds, rehypeHeadingAnchors, rehypeCourseLists, rehypeRoleLines],
    }),
  },
});
