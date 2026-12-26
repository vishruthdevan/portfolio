import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Poems. The filename is the URL slug: cant-tell.md -> /posts/cant-tell/. */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // A quoted string with its UTC offset, e.g. '2025-01-27T03:26:04-05:00'.
    // Kept as a string so the date shows in the offset it was written in.
    date: z.string(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    summary: z.string().nullish(),
    description: z.string().nullish(),
    cover: z.object({ image: z.string(), alt: z.string().optional() }).optional(),
  }),
});

const yearMonth = z.string().regex(/^\d{4}-\d{2}$/, 'Use YYYY-MM, e.g. 2025-06');

/** One file per role. The Markdown body holds the bullet points. */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    title: z.string(),
    start: yearMonth,
    end: z.union([yearMonth, z.literal('present')]),
    location: z.string(),
  }),
});

/** One file per school. The Markdown body holds any extra bullet points. */
const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    school: z.string(),
    location: z.string(),
    qualification: z.string(),
    start: z.number().int(),
    end: z.number().int(),
    courses: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, experience, education };
