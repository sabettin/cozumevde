import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'yazilar'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('yazilar', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postSlug = (p: Post) => p.data.slug || p.id;
export const postUrl = (p: Post) => `/${postSlug(p)}/`;

export const readMin = (p: Post) => {
  const words = (p.body || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

export const trDate = (d: Date) =>
  d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });

export const BGS = ['#DCE7DF', '#F3E6CC', '#E3E1EC', '#E8DDD4', '#D9E6EA', '#E6EBD5'];
