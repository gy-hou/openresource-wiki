import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    key: z.string().min(1),
    type: z.enum(['article', 'project', 'idea', 'tool', 'page']),
    route: z.string().regex(/^\/(?:[^?#]+\/)?$/),
    title: z.string().min(1),
    titleEn: z.string().optional(),
    summary: z.string(),
    summaryEn: z.string().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    author: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    isDraft: z.boolean().default(false),
    visibility: z.enum(['public', 'private', 'unlisted']).default('public'),
    related: z.array(z.string()).default([]),
    source: z.string().optional(),
    cover: z.string().optional(),
    repo: z.string().optional(),
    demo: z.string().optional(),
    status: z.string().optional(),
    legacyLinks: z.array(z.object({ id: z.string(), route: z.string(), title: z.string() })).optional(),
    legacyAnchors: z.array(z.string()).optional(),
  }),
});
export const collections = { wiki };
