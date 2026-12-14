import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Tarihler Türkiye saatine (UTC+3) göre girilir: "2026-12-01" ya da "2026-12-01T15:00".
const TR_OFFSET = 3 * 60 * 60 * 1000;
const trDateField = z.preprocess((v) => {
  if (v instanceof Date) return new Date(v.getTime() - TR_OFFSET); // YAML tarihi UTC okur
  if (typeof v === 'string') {
    const s = v.trim().replace(' ', 'T');
    if (/(Z|[+-]\d\d:?\d\d)$/.test(s)) return new Date(s);
    const full = s.length === 10 ? s + 'T00:00:00' : s.length === 16 ? s + ':00' : s;
    return new Date(Date.parse(full + 'Z') - TR_OFFSET);
  }
  return v;
}, z.date());

const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/yazilar' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    seoTitle: z.string().optional().nullable(),
    seoDescription: z.string().optional().nullable(),
    category: z.enum(['temizlik', 'mutfak', 'duzen-depolama', 'tasarruf', 'bakim-onarim', 'bitki', 'aktuel']),
    date: trDateField,
    updated: trDateField.optional().nullable(),
    image: z.string().optional().nullable(),
    imageAlt: z.string().optional().nullable(),
    imageType: z.enum(['temsili', 'kendi', 'stok']).default('temsili'),
    imageCredit: z.string().optional().nullable(),
    shortAnswer: z.string().optional().nullable(),
    video: z.string().optional().nullable(),
    featured: z.boolean().default(false),
    popular: z.boolean().default(false),
    draft: z.boolean().default(false),
    durum: z.string().optional().nullable(),
    author: z.string().optional().nullable(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional().nullable(),
  }),
});

const sayfalar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sayfalar' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional().nullable(),
  }),
});

export const collections = { yazilar, sayfalar };
