import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { MenuIcon, SearchIcon, XIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { CommandMenu, useCommandMenu } from "@/components/command-menu"
import { cn } from "cn"

const productLinks = [
  { to: "/features", label: "Features", blurb: "Designer, directory sync, rules, and delivery." },
  { to: "/signatures", label: "Signature gallery", blurb: "Fictional Outlook-safe examples." },
  { to: "/compare", label: "SignOps vs Exclaimer", blurb: "Repository facts beside public Exclaimer pages." },
]

const evaluateLinks = [
  { to: "/cost", label: "Cost", blurb: "Open core has no per-user license fee." },
  { to: "/getting-started", label: "Get started", blurb: "Azure, AWS, Google Cloud, and VPS." },
  { to: "/security", label: "Security and hosting", blurb: "Self-hosting and least privilege." },
]

export function SiteHeader() {
  const { open, setOpen } = useCommandMenu()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="border-b border-border bg-fog">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-2 text-xs text-slate">
          <span>DEV preview — not the live SignOps site. Claims stay limited to repository evidence.</span>
          <a href="https://signops.darrenbell.net/" className="underline-offset-2 hover:underline">
            View live site
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 text-ink">
            <img src="/assets/logo-a.svg" width={28} height={28} alt="" />
            <span className="font-medium">SignOps</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[min(720px,calc(100vw-2rem))] gap-4 p-3 md:grid-cols-[1fr_1fr_220px]">
                      <div>
                        <p className="px-2 pb-2 text-xs text-slate">Product</p>
                        {productLinks.map((item) => (
                          <NavigationMenuLink key={item.to} render={<Link to={item.to} />} className="block">
                            <span className="block font-medium text-ink">{item.label}</span>
                            <span className="block text-xs text-slate">{item.blurb}</span>
                          </NavigationMenuLink>
                        ))}
                      </div>
                      <div>
                        <p className="px-2 pb-2 text-xs text-slate">Evaluate</p>
                        {evaluateLinks.map((item) => (
                          <NavigationMenuLink key={item.to} render={<Link to={item.to} />} className="block">
                            <span className="block font-medium text-ink">{item.label}</span>
                            <span className="block text-xs text-slate">{item.blurb}</span>
                          </NavigationMenuLink>
                        ))}
                      </div>
                      <div className="rounded-[20px] bg-peach p-3 text-sienna">
                        <img src="/assets/designer-hero.webp" alt="" className="mb-2 h-20 w-full rounded-xl object-cover object-left-top" />
                        <strong className="block text-sm">Try the designer</strong>
                        <p className="mt-1 text-xs">Open the Outlook-safe designer in your browser.</p>
                        <a href="https://signops-designer-demo.vercel.app" className="mt-2 inline-block text-xs underline">
                          Open designer
                        </a>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <NavLink to="/features" className="rounded-full px-3 py-2 text-sm text-ink hover:bg-mist">
              Features
            </NavLink>
            <NavLink to="/signatures" className="rounded-full px-3 py-2 text-sm text-ink hover:bg-mist">
              Signatures
            </NavLink>
            <NavLink to="/compare" className="rounded-full px-3 py-2 text-sm text-ink hover:bg-mist">
              Compare
            </NavLink>
            <NavLink to="/getting-started" className="rounded-full px-3 py-2 text-sm text-ink hover:bg-mist">
              Get started
            </NavLink>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="inline-flex" onClick={() => setOpen(true)} aria-label="Search pages">
              <SearchIcon />
              <span className="hidden sm:inline">Search</span>
              <kbd className="ml-1 hidden rounded border border-border px-1 text-[10px] text-slate md:inline">⌘K</kbd>
            </Button>
            <a href="https://github.com/darrenbell09/signops" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden md:inline-flex")}>
              GitHub
            </a>
            <a href="https://signops-designer-demo.vercel.app" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
              Try the designer
            </a>
            <Drawer open={menuOpen} onOpenChange={setMenuOpen} swipeDirection="right">
              <DrawerTrigger render={<Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu" />}>
                <MenuIcon />
              </DrawerTrigger>
              <DrawerContent className="w-[min(100%,22rem)]">
                <DrawerHeader className="relative pr-12">
                  <DrawerTitle>Menu</DrawerTitle>
                  <DrawerDescription>SignOps DEV pages</DrawerDescription>
                  <DrawerClose
                    render={<Button variant="outline" size="icon" className="absolute top-3 right-3" aria-label="Close menu" />}
                  >
                    <XIcon />
                  </DrawerClose>
                </DrawerHeader>
                <nav className="flex flex-col gap-1 overflow-y-auto p-4" aria-label="Mobile">
                  {[...productLinks, ...evaluateLinks].map((item) => (
                    <DrawerClose
                      key={item.to}
                      render={<Link to={item.to} className="rounded-xl px-3 py-3 text-base text-ink hover:bg-mist" />}
                    >
                      {item.label}
                    </DrawerClose>
                  ))}
                  <a href="https://github.com/darrenbell09/signops" className="rounded-xl px-3 py-3 text-base text-ink hover:bg-mist">
                    GitHub
                  </a>
                  <a href="https://signops-designer-demo.vercel.app" className={cn(buttonVariants(), "mt-2")}>
                    Try the designer
                  </a>
                </nav>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </header>
      <CommandMenu open={open} onOpenChange={setOpen} />
    </>
  )
}
