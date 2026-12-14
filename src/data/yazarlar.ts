import derya from './yazar.json';
import mustafa from './mustafa-demir.json';

export type Author = { name: string; slug: string; short: string; bio: string; avatar?: string; why?: string; sameAs: string[] };
export const AUTHORS: Author[] = [derya, mustafa];
export const DEFAULT_AUTHOR: Author = derya;
export const getAuthor = (slug?: string | null): Author => AUTHORS.find((a) => a.slug === slug) ?? DEFAULT_AUTHOR;
