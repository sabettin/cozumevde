import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/yazilar' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    category: z.enum(['temizlik', 'mutfak', 'duzen-depolama', 'tasarruf', 'bakim-onarim', 'bitki']),
    date: z.coerce.date(),
    updated: z.coerce.date().optional().nullable(),
    image: z.string().optional().nullable(),
    imageAlt: z.string().optional().nullable(),
    imageType: z.enum(['temsili', 'kendi', 'stok']).default('temsili'),
    imageCredit: z.string().optional().nullable(),
    shortAnswer: z.string().optional().nullable(),
    featured: z.boolean().default(false),
    popular: z.boolean().default(false),
    draft: z.boolean().default(false),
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
