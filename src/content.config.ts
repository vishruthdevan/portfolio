import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Hugo-era frontmatter keys (disableShare, hidemeta, hideSummary, summary...) are
// accepted and ignored where the new layouts don't need them.
const posts = defineCollection({
  // "cant tell.md" gets the id "cant-tell", the same slug Hugo used.
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // Kept as the original string so each post keeps its own timezone offset.
    date: z.string(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    summary: z.string().nullish(),
    description: z.string().nullish(),
    cover: z.object({ image: z.string(), alt: z.string().optional() }).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    draft: z.boolean().default(false),
    description: z.string().nullish(),
  }),
});

export const collections = { posts, pages };
