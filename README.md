# SignOps site

Static marketing site for [SignOps](https://github.com/darrenbell09/signops), the open-source email signature app for IT.

**Live production site:** https://signops.darrenbell.net  
**This branch:** DEV redesign preview. Do not merge until reviewed. Production deploys stay manual.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- shadcn/ui on Base UI
- Static output in `dist/`

## Pages

- `/` — homepage
- `/features` — product capabilities, with Pro labeled separately
- `/signatures` — fictional Outlook-safe signature examples
- `/compare` — SignOps vs Exclaimer, using public Exclaimer pages
- `/cost` — open-core cost; no invented Pro price
- `/getting-started` — Azure, AWS, Google Cloud, VPS
- `/security` — self-hosting and least privilege; no certification claims

`.html` aliases still resolve. DEV pages are `noindex`.

## Local preview

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vercel uses `npm run build` and publishes `dist/`. `vercel.json` sets that build command and output directory.

## Hosting

Production remains a manual Vercel upload from `main`. Do not deploy this DEV preview to production without review.
