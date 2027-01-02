import { useEffect } from "react"
import { Outlet, ScrollRestoration, useLocation, type Location } from "react-router-dom"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { pageMeta, pageUrl } from "@/data/site"

// Every fresh page load gets the key "default", so without this a position saved
// on one page would be applied to the next address opened in the same tab.
const scrollKey = ({ key, pathname, hash }: Location) => (key === "default" ? pathname + hash : key)

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = pageMeta(pathname)
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", pageUrl(pathname))
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
