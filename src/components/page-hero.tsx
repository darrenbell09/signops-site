import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { PlusIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"

export function CtaLink({ to, children, variant = "primary" }: { to: string; children: ReactNode; variant?: "primary" | "outline" | "warm" | "warm-outline" }) {
  const className = cn(
    buttonVariants({ variant: variant.includes("outline") ? "outline" : "default", size: "lg" }),
    "h-11 px-5",
    variant === "warm" && "bg-sienna text-white hover:bg-sienna/90",
    variant === "warm-outline" && "border-sienna bg-transparent text-sienna hover:bg-white/40",
  )
  return to.startsWith("/") ? <Link to={to} className={className}>{children}</Link> : <a href={to} className={className}>{children}</a>
}

export function PageHero({ kicker, title, lead, actions, visual }: { kicker: string; title: string; lead: string; actions?: ReactNode; visual?: ReactNode }) {
  return (
    <section className="border-b border-border bg-fog">
      <div className="wrap grid items-center gap-10 py-14 *:min-w-0 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div>
          <p className="text-sm text-slate">{kicker}</p>
          <h1 className="mt-3 max-w-xl text-4xl leading-[1.12] text-balance text-ink sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate sm:text-lg sm:leading-8">{lead}</p>
          {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {visual ? <div>{visual}</div> : null}
      </div>
    </section>
  )
}

export function FeatureRow({ kicker, title, children, visual, flip }: { kicker: string; title: string; children: ReactNode; visual: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-8 *:min-w-0 lg:grid-cols-2 lg:gap-16">
      <div className={cn(flip && "lg:order-2")}>
        <p className="text-sm text-slate">{kicker}</p>
        <h2 className="mt-2 max-w-lg text-3xl leading-tight text-balance text-ink sm:text-4xl">{title}</h2>
        <div className="mt-4 max-w-lg space-y-4 leading-7 text-slate">{children}</div>
      </div>
      <div className="reveal">{visual}</div>
    </div>
  )
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map(([question, answer]) => (
        <details key={question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-ink [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans tracking-normal">{question}</h3>
            <PlusIcon className="size-5 shrink-0 text-slate transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="mt-3 max-w-2xl leading-7 text-slate">{answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CtaBand({ title, lead, actions }: { title: string; lead: string; actions: ReactNode }) {
  return (
    <section className="py-16">
      <div className="wrap rounded-[24px] bg-peach px-6 py-12 text-sienna sm:px-12 sm:py-16">
        <h2 className="max-w-2xl text-3xl leading-tight text-balance sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7">{lead}</p>
        <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  )
}
