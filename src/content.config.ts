import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    sample: z.boolean().default(false),
    section: z.enum(['project', 'side-project']).optional(),
  }),
});

export const collections = { posts };
