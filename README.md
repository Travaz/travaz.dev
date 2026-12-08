# travaz.dev

Daniel Travaglia's personal site, built with [Astro](https://astro.build) and the Apis design system, published on GitHub Pages at https://travaz.dev.

## Work on it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds into dist/
npm run preview    # serves dist/ as it will be online
npm run check:links
```

Node 24 (see `.nvmrc`).

## Publish

Push to `main`: the **Deploy** workflow builds the site, checks the internal links and publishes it to GitHub Pages. If anything fails, the site stays on the previous version. Pull requests run the **Check** workflow; the **External links** workflow checks outside links every Monday.

The custom domain comes from `public/CNAME`. Pages must use "GitHub Actions" as its source (Settings → Pages).

## Where things are

| What | Where |
|---|---|
| Shared head, header, footer | `src/layouts/Base.astro`, `src/components/` |
| Homepage (English `/`, Italian `/it/`) | `src/components/Home.astro` |
| Homepage text in both languages | `src/i18n/ui.ts` |
| Privacy, 404 | `src/pages/` |
| Future projects (apps, websites) | `src/content/projects/<slug>.md` |
| Apis files (generated, do not edit) | `public/styles/tokens.css`, `public/styles/apis.css`, `public/styles/fonts/`, `public/apis-motion.js`, `public/assets/apis-mark.svg` |
| Site styles and script | `public/styles/site.css`, `public/site.js` |
| Old addresses redirected | `redirects` in `astro.config.mjs` |

## Add a project

Apps, websites or tools you build later go in the homepage "Projects" section, at the top, newest first.

1. Copy `src/content/projects/example.md` to `src/content/projects/<slug>.md` and fill it in: text in English, and in Italian with `textIt`.
2. Put the app icon (`icon`) or a picture (`image`) in `public/projects/<slug>/`.
3. Add the links you have: App Store, website, code.
4. Set `draft: false`, check it with `npm run dev`, then push.
