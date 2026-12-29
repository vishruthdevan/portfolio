import { getPosts, getTags } from '../lib/posts';
import { SITE } from '../site';

// Served at /sitemap.xml, the URL already registered with search engines.
export async function GET() {
  const posts = await getPosts();
  const latest = posts[0]?.data.date;
  const tags = await getTags();

  const entries: { path: string; lastmod?: string }[] = [
    { path: '/', lastmod: latest },
    { path: '/posts/', lastmod: latest },
    ...posts.map((p) => ({ path: `/posts/${p.id}/`, lastmod: p.data.date })),
    { path: '/exposures/' },
    { path: '/tags/', lastmod: latest },
    ...[...tags].map(([slug, { posts }]) => ({ path: `/tags/${slug}/`, lastmod: posts[0].data.date })),
    { path: '/about/' },
    { path: '/education/' },
    { path: '/experience/' },
  ];

  const urls = entries
    .map(({ path, lastmod }) =>
      `  <url>\n    <loc>${SITE.url}${path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="utf-8" standalone="yes"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
