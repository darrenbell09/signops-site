# SignOps site

Static landing page for [SignOps](https://github.com/darrenbell09/signops), the open-source email signature app for IT.

**Live:** https://signops.darrenbell.net  
**Host:** Cloudflare Pages (direct upload)  
**Output directory:** repository root (not `dist/`)

## Contents

- `index.html` — landing page
- `404.html` — not-found page
- `styles.<hash>.css` — layout and tokens (content-hashed)
- `assets/` — Logo A, product screenshots (WebP + PNG), Open Graph card
- `fonts/` — self-hosted Inter and JetBrains Mono (woff2) with OFL licenses
- `_headers` — Cloudflare Pages security and cache headers
- `robots.txt`, `sitemap.xml`

No build step. No analytics or third-party scripts.

## Local preview

```bash
python3 -m http.server 8080 --directory .
```

Open http://127.0.0.1:8080/

## Cloudflare Pages

Create a Pages project with **direct upload**, or connect this repo and set:

- Build command: none / empty
- Output directory: `/` (project root)
