# SignOps site

Static marketing site for [SignOps](https://github.com/darrenbell09/signops), company-wide email signatures. The site is written for company owners and leaders, in plain business language.

**Live production site:** https://signops.darrenbell.net  
**This branch:** DEV redesign preview. Do not merge until reviewed. Production deploys stay manual.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- shadcn/ui on Base UI
- Static output in `dist/`

## Pages

- `/`: homepage
- `/features`: what SignOps does, with planned Pro features labeled
- `/signatures`: gallery of fictional example signatures
- `/compare`: SignOps and Exclaimer, using Exclaimer's public pages
- `/cost`: no per-person fee, and what the customer still pays for
- `/getting-started`: who does what, with links to the setup guides
- `/security`: privacy and control, with no certification claims

Signatures, banners and product views are drawn in code (`src/components/signature.tsx`, `src/components/visuals.tsx`). Portraits and banner photos are free stock photos, and each is used once. Example company logos are recolored placeholders. Sources and licenses: [CREDITS.md](CREDITS.md).

Old `.html` addresses redirect to the clean ones. Unknown addresses return a real 404.

## Local preview

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vercel uses `npm run build` and publishes `dist/`. The build makes the browser files, then renders every page to complete HTML (`scripts/prerender.mjs`), so search engines and AI tools can read the site without running JavaScript. It also writes `robots.txt` and `sitemap.xml`.

## Search engines

Titles, descriptions, structured data and the public address (`SITE_URL`) all live in `src/data/site.ts`. Questions and answers live in `src/data/faqs.ts` and feed both the page and its structured data.

**Every build is hidden from search engines unless you say otherwise.** Two separate controls do this:

1. Each page carries a `noindex` tag, and the draft banner shows, unless the build has `VITE_SITE_LIVE=true`.
2. `vercel.json` sends `X-Robots-Tag: noindex` on every address except `signops.darrenbell.net`.

To open production to search engines:

1. In the production Vercel project only, set `VITE_SITE_LIVE=true` for the Production environment.
2. Deploy to `signops.darrenbell.net`.
3. Check that the page source says `index,follow` and that no `X-Robots-Tag` header is sent.
4. Submit `https://signops.darrenbell.net/sitemap.xml` in Google Search Console.

If the public address changes, update `SITE_URL` and the host in `vercel.json`.

Share images are in `public/assets/og/`. To remake them, serve the built site, then run `npm install --no-save playwright` and `node scripts/share-images.mjs http://localhost:4173`. Files under `/assets` are cached for a year, so give changed images a new name.

## Hosting

Production remains a manual Vercel upload from `main`. Do not deploy this DEV preview to production without review.
