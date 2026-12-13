import { getPosts, postUrl } from '../data/posts';
import { SITE } from '../data/site';

// Google Haberler site haritası: yalnızca son 2 günde yayınlanan yazılar (Google'ın kuralı).
// Site her yayında yeniden derlendiği için liste kendiliğinden güncel kalır.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const sinir = Date.now() - 2 * 24 * 3600 * 1000;
  const posts = (await getPosts()).filter((p) => p.data.date.getTime() >= sinir).slice(0, 1000);
  const items = posts.map((p) => {
    const loc = new URL(postUrl(p), SITE.url).href;
    return `<url><loc>${esc(loc)}</loc><news:news><news:publication><news:name>${esc(SITE.name)}</news:name><news:language>tr</news:language></news:publication><news:publication_date>${p.data.date.toISOString()}</news:publication_date><news:title>${esc(p.data.title)}</news:title></news:news></url>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${items}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
