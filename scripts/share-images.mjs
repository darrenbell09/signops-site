// Builds the 1200x630 share image for each page from that page's own headline and visual.
import { chromium } from "playwright"

const base = process.argv[2] ?? "http://localhost:4173"
const pages = { home: "/", features: "/features", signatures: "/signatures", compare: "/compare", cost: "/cost", "getting-started": "/getting-started", security: "/security" }
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

for (const [name, path] of Object.entries(pages)) {
  await page.goto(base + path, { waitUntil: "networkidle" })
  await page.evaluate(() => {
    const hero = document.querySelector("main section > .wrap")
    const title = hero.querySelector("h1").textContent
    const visual = hero.children[1]
    const width = visual.offsetWidth
    const card = document.createElement("div")
    card.style.cssText = "position:fixed;inset:0;width:1200px;height:630px;z-index:999;background:#fafafb;overflow:hidden;display:flex;align-items:center"
    card.innerHTML = `<div style="width:520px;flex:none;padding-left:64px">
      <div style="display:flex;align-items:center;gap:14px;font-size:28px;font-weight:600;color:#17191c"><img src="/assets/logo-a.svg" width="48" height="48" alt="">SignOps</div>
      <p class="font-heading" style="font-size:54px;line-height:1.1;margin-top:40px;color:#17191c;text-wrap:balance;letter-spacing:-.03em"></p>
      <p style="font-size:22px;margin-top:28px;color:#5c606a">Company email signatures, made simple</p></div>`
    card.querySelector("p").textContent = title
    const stage = document.createElement("div")
    const scale = Math.min(570 / width, 540 / visual.offsetHeight)
    stage.style.cssText = `position:absolute;right:50px;top:50%;width:${width}px;transform-origin:right center;transform:translateY(-50%) scale(${scale})`
    stage.append(visual)
    card.append(stage)
    document.body.append(card)
  })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `public/assets/og/${name}.v1.jpg`, type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } })
}
await browser.close()
