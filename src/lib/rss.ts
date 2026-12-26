import type { Post } from './posts';
import { rfc822 } from './dates';
import { SITE } from '../config';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** An RSS 2.0 feed in the same shape Hugo produced, with each post's full HTML. */
export function rssResponse({ section, path, posts }: { section?: string; path: string; posts: Post[] }) {
  const title = section ? `${section} on ${SITE.title}` : SITE.title;
  const description = section ? `Recent content in ${section} on ${SITE.title}` : `Recent content on ${SITE.title}`;
  const link = `${SITE.url}${path}`;
  const items = posts.map((post) => {
    const url = `${SITE.url}/posts/${post.id}/`;
    return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${url}</link>
      <pubDate>${rfc822(post.data.date)}</pubDate>
      <guid>${url}</guid>
      <description>${escape(post.rendered?.html ?? '')}</description>
    </item>`;
  });
  const lastBuild = posts[0] ? `\n    <lastBuildDate>${rfc822(posts[0].data.date)}</lastBuildDate>` : '';
  const xml = `<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(title)}</title>
    <link>${link}</link>
    <description>${escape(description)}</description>
    <language>en</language>${lastBuild}
    <atom:link href="${link}index.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
