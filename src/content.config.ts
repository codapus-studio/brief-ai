import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { EDITORIAL_TYPES } from './lib/classify';

const link = z.object({
  title: z.string().min(1),
  url: z.string().url().refine((value) => value.startsWith('https://'), 'Use HTTPS links'),
});
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const utc = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(utc.valueOf()) && utc.toISOString().slice(0, 10) === value;
}, 'Use a valid YYYY-MM-DD date');

const articles = defineCollection({
  loader: glob({ base: './content/articles', pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string().min(1),
    date,
    published: date.optional(),
    updated: date.optional(),
    editorialType: z.enum(EDITORIAL_TYPES),
    importance: z.enum(['A', 'B', 'C']),
    summary: z.string().min(1),
    seoDescription: z.string().trim().min(30).max(170).optional(),
    topic: z.literal('AI'),
    evidence: z.string().min(1),
    source: link,
    support: z.array(link).default([]),
  }),
});
const guides = defineCollection({
  loader: glob({ base: './content/guides', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1), date, updated: date.optional(),
    summary: z.string().min(1), seoDescription: z.string().min(30).max(170),
    sources: z.array(link).min(1),
  }),
});
export const collections = { articles, guides };
