import type { APIContext } from 'astro';
import { getTags, tagTitle, type Post } from '../../../lib/posts';
import { rssResponse } from '../../../lib/rss';

export async function getStaticPaths() {
  const tags = await getTags();
  return [...tags].map(([slug, { name, posts }]) => ({ params: { tag: slug }, props: { name, posts } }));
}

export function GET({ params, props }: APIContext<{ name: string; posts: Post[] }>) {
  return rssResponse({
    section: tagTitle(props.name),
    path: `/tags/${params.tag}/`,
    posts: props.posts,
  });
}
