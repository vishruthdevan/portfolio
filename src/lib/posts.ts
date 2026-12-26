import { getCollection, render, type CollectionEntry } from 'astro:content';
import { timestamp } from './dates';

export type Post = CollectionEntry<'posts'>;

export interface PostStats {
  wordCount: number;
  readingTime: number;
  autoSummary: string;
}

/** Published posts, newest first. Drafts are never built, as with Hugo's buildDrafts: false. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => timestamp(b.data.date) - timestamp(a.data.date));
}

/** Word count, reading time and summary computed by src/plugins/remark-post-stats.mjs. */
export async function getStats(entry: CollectionEntry<'posts' | 'pages'>): Promise<PostStats> {
  const { remarkPluginFrontmatter } = await render(entry);
  return remarkPluginFrontmatter as PostStats;
}

/** Hugo urlized tag names for their URLs. */
export const tagSlug = (tag: string) =>
  tag.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');

/** Hugo showed tags title-cased on post pages ("poem" -> "Poem"). */
export const tagTitle = (tag: string) => tag.replace(/\b\w/g, (c) => c.toUpperCase());

/** Every tag used by a published post, with its posts. */
export async function getTags(): Promise<Map<string, { name: string; posts: Post[] }>> {
  const tags = new Map<string, { name: string; posts: Post[] }>();
  for (const post of await getPosts()) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      if (!tags.has(slug)) tags.set(slug, { name, posts: [] });
      tags.get(slug)!.posts.push(post);
    }
  }
  return tags;
}

export const absolute = (path: string) => new URL(path, 'https://vishruth.dev').href;
