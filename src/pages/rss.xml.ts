import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../data/posts';
import { SITE, catBySlug } from '../data/site';
import { getAuthor } from '../data/yazarlar';

export async function GET() {
  const posts = (await getPosts()).slice(0, 50);
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: SITE.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      link: postUrl(p),
      pubDate: p.data.date,
      categories: [catBySlug(p.data.category)?.name || p.data.category],
      author: `${SITE.email} (${getAuthor(p.data.author).name})`,
      ...(p.data.image ? { enclosure: { url: new URL(p.data.image, SITE.url).href, type: 'image/jpeg', length: 0 } } : {}),
    })),
    customData: '<language>tr-TR</language>',
  });
}
