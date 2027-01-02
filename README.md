# SignOps site

Static marketing site for [SignOps](https://github.com/darrenbell09/signops), the open-source email signature app for IT.

**Live production site:** https://signops.darrenbell.net  
**This branch:** DEV redesign preview. Do not merge until reviewed. Production deploys stay manual.

## Pages

- `index.html` — homepage
- `features.html` — product capabilities, with Pro labeled separately
- `signatures.html` — fictional Outlook-safe signature examples
- `compare.html` — SignOps vs Exclaimer, using public Exclaimer pages
- `cost.html` — open-core cost; no invented Pro price
- `getting-started.html` — Azure, AWS, Google Cloud, VPS
- `security.html` — self-hosting and least privilege; no certification claims
- `404.html`

Also: `css/site.css`, `js/site.js`, `signatures/` standalone HTML, `assets/`, `fonts/`, `vercel.json`.

No production build step. Signature examples use inline styles, so the DEV CSP allows `'unsafe-inline'` for styles only. DEV pages are `noindex`.

## Local preview

```bash
python3 -m http.server 8080 --directory .
```

## Hosting

Production remains a manual Vercel upload from `main`. Do not deploy this DEV preview to production without review.
