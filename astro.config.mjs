// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://travaz.dev',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'it'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // Addresses of the previous VitePress site that search engines still know.
  redirects: {
    '/privacy-policy': '/privacy/',
    '/project': '/#projects',
    '/experience': '/#path',
    '/wishlist': '/',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', it: 'it-CH' } },
    }),
  ],
});
