import { FAQS, type FaqItem } from "@/data/faqs"

/** The one place to change the public address of the site. */
export const SITE_URL = "https://signops.darrenbell.net"

/** True only in a production build made with VITE_SITE_LIVE=true. See README. */
export const IS_LIVE = import.meta.env.VITE_SITE_LIVE === "true"

export type PageMeta = { title: string; description: string; label: string; og: string; faq?: readonly FaqItem[]; software?: boolean }

export const PAGES: Record<string, PageMeta> = {
  "/": {
    label: "Home", og: "home", faq: FAQS.home, software: true,
    title: "Email Signature Management for Your Company | SignOps",
    description: "Give every employee a matching, professional email signature. Approve one design, keep details right and promote your business, with no per-person fee.",
  },
  "/features": {
    label: "Features", og: "features", software: true,
    title: "Email Signature Software for Microsoft 365 & Google",
    description: "Email signature software for Microsoft 365 and Google Workspace. One locked design, accurate details, banners and legal wording for your whole company.",
  },
  "/signatures": {
    label: "Signature gallery", og: "signatures",
    title: "Company Email Signature Examples to Inspire | SignOps",
    description: "See nine company email signature examples with photos, logos and campaign banners, designed for law, finance, retail, travel, healthcare and more.",
  },
  "/compare": {
    label: "SignOps and Exclaimer", og: "compare", faq: FAQS.compare,
    title: "Exclaimer Alternative With No Per-Person Fee | SignOps",
    description: "Looking for an Exclaimer alternative? Compare price, privacy, coverage and support side by side, and find out honestly which one suits your company.",
  },
  "/cost": {
    label: "Cost", og: "cost", faq: FAQS.cost, software: true,
    title: "Email Signature Management Cost and Savings | SignOps",
    description: "SignOps is free for one company, with no per-person fee. See what you would still pay to run it, and compare yearly costs for a team of your size.",
  },
  "/getting-started": {
    label: "Get started", og: "getting-started", faq: FAQS.start,
    title: "How to Set Up Company Email Signatures | SignOps",
    description: "Lead your company’s new email signatures without being technical. See what you decide, what to hand over, and how to launch with a small group first.",
  },
  "/security": {
    label: "Privacy and control", og: "security",
    title: "Private Email Signature Management | SignOps",
    description: "Improve how your company’s email looks without sending it through another business. See what SignOps can access, what it can’t, and who stays in charge.",
  },
}

export const NOT_FOUND: PageMeta = {
  label: "Page not found", og: "home",
  title: "Page Not Found | SignOps",
  description: "This page has moved or never existed. Head back to the SignOps homepage or browse our company email signature examples.",
}

export const pageMeta = (path: string) => PAGES[path] ?? NOT_FOUND
export const pageUrl = (path: string) => SITE_URL + path

function jsonLd(path: string, page: PageMeta) {
  const org = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SignOps", url: `${SITE_URL}/`, logo: `${SITE_URL}/assets/apple-touch-icon.png` }
  const graph: object[] = [org, { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "SignOps", url: `${SITE_URL}/`, publisher: { "@id": org["@id"] } }]
  if (page.software) {
    graph.push({
      "@type": "SoftwareApplication", "@id": `${SITE_URL}/#software`, name: "SignOps", url: `${SITE_URL}/`,
      applicationCategory: "BusinessApplication", operatingSystem: "Web browser", isAccessibleForFree: true,
      description: PAGES["/"].description, publisher: { "@id": org["@id"] },
      featureList: ["One locked email signature design for a whole company", "Employee details filled in from Microsoft 365, Google Workspace or a spreadsheet", "Different signatures for different teams and brands", "Campaign banners", "Approved legal wording"],
    })
  }
  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"], [page.label, path]].map(([name, to], index) => ({ "@type": "ListItem", position: index + 1, name, item: pageUrl(to) })),
    })
  }
  if (page.faq) {
    graph.push({ "@type": "FAQPage", mainEntity: page.faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) })
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")
}

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

export function headTags(path: string) {
  const known = path in PAGES
  const page = pageMeta(path)
  const title = esc(page.title)
  const description = esc(page.description)
  const image = `${SITE_URL}/assets/og/${page.og}.v1.jpg`
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${IS_LIVE && known ? "index,follow,max-image-preview:large" : "noindex,nofollow"}">`,
    ...(known
      ? [
          `<link rel="canonical" href="${pageUrl(path)}">`,
          `<meta property="og:type" content="website">`,
          `<meta property="og:site_name" content="SignOps">`,
          `<meta property="og:title" content="${title}">`,
          `<meta property="og:description" content="${description}">`,
          `<meta property="og:url" content="${pageUrl(path)}">`,
          `<meta property="og:image" content="${image}">`,
          `<meta property="og:image:width" content="1200">`,
          `<meta property="og:image:height" content="630">`,
          `<meta property="og:image:alt" content="${title}">`,
          `<meta name="twitter:card" content="summary_large_image">`,
          `<meta name="twitter:title" content="${title}">`,
          `<meta name="twitter:description" content="${description}">`,
          `<meta name="twitter:image" content="${image}">`,
          `<script type="application/ld+json">${jsonLd(path, page)}</script>`,
        ]
      : []),
  ].join("\n    ")
}

export function sitemap() {
  const urls = Object.keys(PAGES).map((path) => `  <url><loc>${pageUrl(path)}</loc></url>`).join("\n")
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

/** Crawlers must be able to fetch a page to see its noindex tag, so previews are not blocked here. */
export function robots() {
  return `User-agent: *\nAllow: /\n${IS_LIVE ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ""}`
}
