import { Link } from "react-router-dom"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { PLAN_LINKS, PRODUCT_LINKS } from "@/data/nav"

export default function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange} swipeDirection="right">
      <DrawerContent className="w-[min(100%,22rem)]">
        <DrawerHeader className="relative pr-12">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerDescription>Explore SignOps</DrawerDescription>
          <DrawerClose render={<Button variant="outline" size="icon" className="absolute top-3 right-3" aria-label="Close menu" />}>
            <XIcon />
          </DrawerClose>
        </DrawerHeader>
        <nav className="flex flex-col gap-1 overflow-y-auto p-4" aria-label="Mobile">
          {[...PRODUCT_LINKS, ...PLAN_LINKS].map((item) => (
            <Link key={item.to} to={item.to} onClick={() => onOpenChange(false)} className="rounded-xl px-3 py-3 text-base text-ink hover:bg-mist">
              {item.label}
            </Link>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  )
}
