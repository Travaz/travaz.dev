import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Future projects (apps, websites, tools): one Markdown file each in
// src/content/projects/<slug>.md. They appear at the top of the homepage
// "Projects" section, newest first, in both languages.
// Entries with draft: true (like example.md, the template) are not shown.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    /** Used only to sort the projects, newest first. */
    date: z.coerce.date(),
    /** What the card shows as the period, e.g. "2027" or "Jan 2027 – present". */
    when: z.string(),
    whenIt: z.string().optional(),
    platforms: z.array(z.enum(['iOS', 'iPadOS', 'macOS', 'watchOS', 'visionOS', 'Web'])).default([]),
    text: z.string(),
    textIt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** An app icon under public/, shown centred (at least 192×192). */
    icon: z.string().optional(),
    /** Or a picture under public/ that fills the card. */
    image: z.object({ src: z.string(), width: z.number(), height: z.number(), alt: z.string().default('') }).optional(),
    links: z.object({
      appStore: z.string().url().optional(),
      web: z.string().url().optional(),
      repo: z.string().url().optional(),
    }).default({}),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
