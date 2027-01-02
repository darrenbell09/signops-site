import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"

// Turns the client build into one complete HTML file per page.
const { headTags, PAGES, render, robots, sitemap } = await import("../dist-ssr/prerender.js")
const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"))
const template = readFileSync("dist/index.html", "utf8")
const assets = readdirSync("dist/assets")

const sources = {
  "/": "Home", "/features": "Features", "/signatures": "Signatures", "/compare": "Compare",
  "/cost": "Cost", "/getting-started": "GettingStarted", "/security": "Security", "/404": "NotFound",
}
const fonts = [/^inter-latin-wght-normal.*woff2$/, /^source-serif-4-latin-wght-normal.*woff2$/].map((pattern) => {
  const file = assets.find((name) => pattern.test(name))
  if (!file) throw new Error(`Font not found: ${pattern}`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`
})

function chunks(key, seen = new Set()) {
  if (!seen.has(key)) {
    seen.add(key)
    for (const next of manifest[key].imports ?? []) chunks(next, seen)
  }
  return seen
}

for (const path of [...Object.keys(PAGES), "/404"]) {
  const key = `src/pages/${sources[path]}.tsx`
  if (!manifest[key]) throw new Error(`No page file for ${path}`)
  const preloads = [...chunks(key)]
    .map((name) => manifest[name].file)
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" href="/${file}" crossorigin>`)
  const html = template
    .replace("<!--head-->", () => [headTags(path), ...fonts, ...preloads].join("\n    "))
    .replace("<!--app-->", await render(path).then((body) => () => body))
  writeFileSync(`dist${path === "/" ? "/index" : path}.html`, html)
}

writeFileSync("dist/robots.txt", robots())
writeFileSync("dist/sitemap.xml", sitemap())
rmSync("dist/.vite", { recursive: true })
rmSync("dist-ssr", { recursive: true })
