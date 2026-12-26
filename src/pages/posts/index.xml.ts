import { getPosts } from '../../lib/posts';
import { rssResponse } from '../../lib/rss';

export async function GET() {
  return rssResponse({ section: 'Posts', path: '/posts/', posts: await getPosts() });
}
