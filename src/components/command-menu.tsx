import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { EXTERNAL, PAGES } from "@/data/nav"

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search SignOps" description="Jump to a page or open a public resource.">
      <CommandInput placeholder="Search pages and resources" />
      <CommandList>
        <CommandEmpty>No matching page.</CommandEmpty>
        <CommandGroup heading="Pages">
          {PAGES.map((page) => (
            <CommandItem
              key={page.href}
              value={page.label}
              onSelect={() => {
                navigate(page.href)
                onOpenChange(false)
              }}
            >
              {page.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Resources">
          {EXTERNAL.map((item) => (
            <CommandItem
              key={item.href}
              value={item.label}
              onSelect={() => {
                window.open(item.href, "_blank", "noopener,noreferrer")
                onOpenChange(false)
              }}
            >
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

export function useCommandMenu() {
  const [open, setOpen] = useState(false)
  return { open, setOpen }
}
