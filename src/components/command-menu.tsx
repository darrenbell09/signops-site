import { useNavigate } from "react-router-dom"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { PLAN_LINKS, PRODUCT_LINKS } from "@/data/nav"

const PAGES = [{ to: "/", label: "Home" }, ...PRODUCT_LINKS, ...PLAN_LINKS]

export default function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search SignOps" description="Find a page.">
      <CommandInput placeholder="What are you looking for?" />
      <CommandList>
        <CommandEmpty>Nothing found. Try another word.</CommandEmpty>
        <CommandGroup heading="Pages">
          {PAGES.map((page) => (
            <CommandItem
              key={page.to}
              value={page.label}
              onSelect={() => {
                navigate(page.to)
                onOpenChange(false)
              }}
            >
              {page.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
