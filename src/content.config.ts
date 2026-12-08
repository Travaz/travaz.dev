import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per published app in src/content/apps/<slug>.md.
// Each app gets /apps/<slug>/, /apps/<slug>/privacy and /apps/<slug>/support:
// the last two are the URLs App Store Connect asks for.
// Entries with draft: true (like example.md, the template) are never built.
const apps = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/apps' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    taglineIt: z.string().optional(),
    platforms: z.array(z.enum(['iOS', 'iPadOS', 'macOS', 'watchOS', 'visionOS', 'Web'])).min(1),
    released: z.coerce.date(),
    /** Path under public/, e.g. /apps/gym-harness/icon.png (at least 192×192). */
    icon: z.string(),
    appStoreUrl: z.string().url().optional(),
    /** Numeric App Store id: shows Safari's Smart App Banner on the app page. */
    appStoreId: z.string().regex(/^\d+$/).optional(),
    webUrl: z.string().url().optional(),
    supportEmail: z.string().email().default('dani@travaz.dev'),
    privacy: z.object({
      updated: z.coerce.date(),
      /** What the app collects and why. Empty list: it collects nothing. */
      collected: z.array(z.object({ data: z.string(), purpose: z.string() })).default([]),
      thirdParties: z.array(z.string()).default([]),
    }),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { apps };
