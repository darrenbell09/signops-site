import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { ChevronDownIcon, MenuIcon, SearchIcon } from "lucide-react"
import { BrandLogo } from "@/components/signature"
import { Button, buttonVariants } from "@/components/ui/button"
import { PLAN_LINKS, PRODUCT_LINKS } from "@/data/nav"
import { BRANDS } from "@/data/signatures"
import { IS_LIVE, SITE_URL } from "@/data/site"
import { cn } from "cn"

// Both are loaded the first time someone opens them, to keep every page light.
const CommandMenu = lazy(() => import("@/components/command-menu"))
const MobileMenu = lazy(() => import("@/components/mobile-menu"))

const TABS = [["/features", "Features"], ["/signatures", "Signatures"], ["/compare", "Compare"], ["/cost", "Cost"]] as const

function MegaMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative" onBlur={(event) => { if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false) }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="explore-menu" onClick={() => setOpen(!open)} className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-ink hover:bg-mist">
        Explore
        <ChevronDownIcon className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <div id="explore-menu" hidden={!open} className="absolute top-12 left-0 w-[740px] rounded-[24px] border border-border bg-white p-4 shadow-[0_24px_60px_-20px_rgba(23,25,28,0.3)]">
        <div className="grid grid-cols-[1fr_1fr_200px] gap-4">
          {([["Product", PRODUCT_LINKS], ["Plan", PLAN_LINKS]] as const).map(([heading, links]) => (
            <div key={heading}>
              <p className="px-3 pb-2 text-xs text-slate">{heading}</p>
              {links.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-2.5 text-sm hover:bg-mist">
                  <span className="block font-medium text-ink">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-slate">{item.blurb}</span>
                </Link>
              ))}
            </div>
          ))}
          <Link to="/signatures" onClick={() => setOpen(false)} className="rounded-[20px] bg-peach p-4 text-sienna">
            <span className="mb-4 block rounded-xl bg-white p-3"><BrandLogo brand={BRANDS.brightHarbor} size={28} /></span>
            <strong className="block text-sm">Find your style</strong>
            <span className="mt-1 block text-xs leading-5">See signatures made for businesses like yours.</span>
            <span className="mt-3 block text-xs underline">Browse the gallery</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export function SiteHeader() {
  const [search, setSearch] = useState(false)
  const [searchUsed, setSearchUsed] = useState(false)
  const [menu, setMenu] = useState(false)
  const [menuUsed, setMenuUsed] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setSearchUsed(true)
        setSearch((value) => !value)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      {IS_LIVE ? null : (
        <div className="border-b border-border bg-fog">
          <div className="wrap flex flex-wrap items-center justify-between gap-2 py-2 text-xs text-slate">
            <span>Draft preview. This is not the live SignOps website.</span>
            <a href={SITE_URL} className="underline underline-offset-2">View live site</a>
          </div>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 text-ink">
            <img src="/assets/logo-a.svg" width={28} height={28} alt="" />
            <span className="font-medium">SignOps</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <MegaMenu />
            {TABS.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => cn("rounded-full px-3 py-2 text-sm text-ink hover:bg-mist", isActive && "bg-mist")}>{label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => { setSearchUsed(true); setSearch(true) }}>
              <SearchIcon aria-hidden="true" />
              Search
            </Button>
            <Link to="/getting-started" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>Get started</Link>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => { setMenuUsed(true); setMenu(true) }}><MenuIcon /></Button>
          </div>
        </div>
      </header>
      <Suspense fallback={null}>
        {searchUsed ? <CommandMenu open={search} onOpenChange={setSearch} /> : null}
        {menuUsed ? <MobileMenu open={menu} onOpenChange={setMenu} /> : null}
      </Suspense>
    </>
  )
}
