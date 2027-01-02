# SignOps site

Static landing page for [SignOps](https://github.com/darrenbell09/signops), the open-source email signature app for IT.

**Live:** https://signops.darrenbell.net  
**Host:** Vercel (project `signops-site`, team `darren-bell`)  
**Output directory:** repository root (not `dist/`)

## Contents

- `index.html` — landing page
- `404.html` — not-found page
- `styles.<hash>.css` — layout and tokens (content-hashed)
- `assets/` — Logo A, product screenshots (WebP + PNG), Open Graph card
- `fonts/` — self-hosted Inter and JetBrains Mono (woff2) with OFL licenses
- `vercel.json` — Vercel security and cache headers
- `_headers` — legacy Cloudflare Pages headers (ignored by Vercel)
- `robots.txt`, `sitemap.xml`

No build step. No analytics or third-party scripts.

## Local preview

```bash
python3 -m http.server 8080 --directory .
```

Open http://127.0.0.1:8080/

## Hosting and deployment

The site is hosted on Vercel in the `signops-site` project of the `darren-bell` team and is live at https://signops.darrenbell.net. It is also available at https://signops-site.vercel.app.

This is a plain static site with no build step:

- Framework preset: Other (`null`)
- Build command: none
- Root directory and output directory: repository root (`.`), with `index.html` at the root
- Environment variables: none required

The security and caching headers are defined in `vercel.json`. The legacy `_headers` file is retained for compatibility with Cloudflare Pages, but Vercel ignores it; edit `vercel.json` to change the live site's headers. If you rename the content-hashed stylesheet, update its cache rule in that file.

### Redeploying

Deployments are manual uploads; merging into GitHub does not deploy the site automatically. To publish an update from `main` using the Vercel connector:

1. Upload each site file as base64 with `upload_file` to the `darren-bell` team, supplying its SHA1 and size. Include `index.html`, `404.html`, `vercel.json`, the stylesheet, `assets/`, `fonts/`, `robots.txt`, and `sitemap.xml`.
2. Create a deployment with `create_deployment` for the existing `signops-site` project, with target `production`. Keep the framework unset (static), leave the build command empty, and set the output directory to `.`. Include the full file list, with each relative path, SHA1, and size.
3. Wait until the deployment is ready, then check https://signops.darrenbell.net, an image or the stylesheet, and an unknown path (which should return the custom 404 page).

To roll back, promote a previous production deployment in the Vercel dashboard.
