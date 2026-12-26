import { SITE } from '../config';

export function GET() {
  return new Response(`User-agent: *\nDisallow:\nSitemap: ${SITE.url}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
