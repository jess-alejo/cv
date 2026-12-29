import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// z.coerce.date() alone turns a blank date into 1970 instead of failing
const date = z.date().or(z.string().pipe(z.coerce.date()));
const text = z.string().trim().min(1);

// A CMS can save an optional field left blank as '' or null
const blankToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value);

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: text,
    date,
    hook: text,
    outline: z.array(text).min(1),
    sources: z.array(z.object({
      title: text,
      url: z.string().url(),
    })).min(1),
  }),
});

const references = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/references' }),
  schema: z.object({
    category: z.string(),
    icon: z.string(),
    links: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      description: z.string().optional(),
    })),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    category: z.array(z.string()),
    date: z.preprocess(blankToUndefined, date.optional()),
    tags: z.preprocess(blankToUndefined, z.array(z.string()).optional()),
    source: z.preprocess(blankToUndefined, z.string().url().optional()),
  }),
});

export const collections = { posts, references, notes };
