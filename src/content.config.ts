import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string().max(170),
    hub: z.enum(['golf-simulators', 'launch-monitors', 'sim-setup']),
    kind: z.enum(['guide', 'comparison', 'buying-guide', 'tool']).default('guide'),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
    takeaways: z.array(z.string()).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    related: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    image: z.object({ id: z.string(), alt: z.string() }).optional(),
  }),
});

export const collections = { guides };
