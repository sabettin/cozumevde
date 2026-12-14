import ekip from './yazar.json';

export type Author = { name: string; slug: string; short: string; bio: string; avatar?: string; why?: string; sameAs: string[] };
export const AUTHORS: Author[] = [ekip];
export const DEFAULT_AUTHOR: Author = ekip;
export const getAuthor = (slug?: string | null): Author => AUTHORS.find((a) => a.slug === slug) ?? DEFAULT_AUTHOR;
