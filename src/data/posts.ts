import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, AKTUEL_YAYINDA } from './site';

export type Post = CollectionEntry<'yazilar'>;

export async function getPosts(): Promise<Post[]> {
  // Taslaklar ve yayın saati henüz gelmemiş (zamanlanmış) yazılar sitede görünmez.
  const now = Date.now();
  const all = await getCollection('yazilar', ({ data }) => !data.draft && data.date.getTime() <= now && (AKTUEL_YAYINDA || data.category !== 'aktuel'));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postSlug = (p: Post) => p.data.slug || p.id;
export const postUrl = (p: Post) => `/${postSlug(p)}/`;

export const readMin = (p: Post) => {
  const words = (p.body || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
};

export const trDate = (d: Date) =>
  d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });

export const BGS = ['#DCE7DF', '#F3E6CC', '#E3E1EC', '#E8DDD4', '#D9E6EA', '#E6EBD5'];

// Yazısı olan kategoriler (boş kategoriler menüde, ana sayfada ve site haritasında görünmez)
export async function activeCategories() {
  const posts = await getPosts();
  return CATEGORIES.filter((c) => posts.some((p) => p.data.category === c.slug));
}
