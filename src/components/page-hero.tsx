import type { ReactNode } from "react"
import { BlurFade } from "@/components/ui/blur-fade"

export function PageHero({
  kicker,
  title,
  lead,
  actions,
  visual,
}: {
  kicker: string
  title: string
  lead: string
  actions?: ReactNode
  visual?: ReactNode
}) {
  return (
    <section className="border-b border-border bg-fog">
      <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <BlurFade>
          <p className="text-sm text-slate">{kicker}</p>
          <h1 className="mt-3 max-w-xl text-4xl leading-[1.15] text-ink sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate sm:text-lg">{lead}</p>
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </BlurFade>
        {visual ? <BlurFade delay={0.08}>{visual}</BlurFade> : null}
      </div>
    </section>
  )
}

export function CtaBand({
  title,
  lead,
  actions,
}: {
  title: string
  lead: string
  actions: ReactNode
}) {
  return (
    <section className="py-16">
      <div className="wrap rounded-[24px] bg-peach px-6 py-10 text-sienna sm:px-10">
        <h2 className="max-w-2xl text-3xl leading-tight sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7">{lead}</p>
        <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  )
}
