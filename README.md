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
| Published apps | `src/content/apps/<slug>.md` → `/apps/<slug>/`, `/privacy/`, `/support/` |
| Apis files (generated, do not edit) | `public/styles/tokens.css`, `public/styles/apis.css`, `public/styles/fonts/`, `public/apis-motion.js`, `public/assets/apis-mark.svg` |
| Site styles and script | `public/styles/site.css`, `public/site.js` |
| Old addresses redirected | `redirects` in `astro.config.mjs` |

## Add an app

1. Copy `src/content/apps/example.md` to `src/content/apps/<slug>.md` and fill it in.
2. Put the icon at `public/apps/<slug>/icon.png`.
3. Set `draft: false` and push. The homepage shows an "Apps" section as soon as one app is published.
4. In App Store Connect use `https://travaz.dev/apps/<slug>/privacy/` as the privacy policy URL and `https://travaz.dev/apps/<slug>/support/` as the support URL.

For universal links, add `public/.well-known/apple-app-site-association` (JSON, no extension) and check after the deploy that `https://travaz.dev/.well-known/apple-app-site-association` is served: the Pages artifact may leave out hidden folders.
