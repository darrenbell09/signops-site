import { useMemo, useState } from "react"
import { CtaBand, CtaLink, PageHero } from "@/components/page-hero"
import { EmailFrame, PhoneFrame, SignatureView } from "@/components/signature"
import { GalleryHeroVisual } from "@/components/visuals"
import { FILTERS, SIGNATURES } from "@/data/signatures"
import { cn } from "cn"

const VIEWS = ["Outlook", "Gmail", "Phone"] as const
const chip = (on: boolean) => cn("rounded-full border px-4 py-2 text-sm transition-colors", on ? "border-ink bg-ink text-white" : "border-border bg-white text-ink hover:bg-mist")

export function SignaturesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all")
  const [view, setView] = useState<(typeof VIEWS)[number]>("Outlook")
  const items = useMemo(() => SIGNATURES.filter((item) => filter === "all" || item.tag === filter), [filter])

  return (
    <>
      <PageHero
        kicker="Company email signature examples"
        title="Signatures your people will be proud to send."
        lead="Find a style that suits your business. Every example can carry your logo, your colors, your people and whatever you’d like customers to do next."
        actions={<><CtaLink to="/getting-started">Get started</CtaLink><CtaLink to="/features" variant="outline">See how it works</CtaLink></>}
        visual={<GalleryHeroVisual />}
      />
      <section className="py-12 lg:py-16">
        <div className="wrap">
          <h2 className="mb-6 text-3xl text-ink sm:text-4xl">Find one for your industry.</h2>
          <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Choose an industry">
            {FILTERS.map((item) => <button key={item.id} type="button" className={chip(filter === item.id)} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Choose where the email is shown">
            <span className="mr-1 text-sm text-slate">See it in</span>
            {VIEWS.map((item) => <button key={item} type="button" className={chip(view === item)} aria-pressed={view === item} onClick={() => setView(item)}>{item}</button>)}
          </div>
          <div className={cn("mt-10 grid gap-x-8 gap-y-12 *:min-w-0", view === "Phone" ? "sm:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-2")}>
            {items.map((sig) => (
              <article key={sig.id}>
                <div className={cn("rounded-[28px] p-4 sm:p-7", view === "Phone" && "flex justify-center")} style={{ background: `color-mix(in srgb, ${sig.brand.accent} 42%, white)` }}>
                  {view === "Phone" ? (
                    <PhoneFrame subject="Thank you" body="It was great speaking with you today." className="w-full max-w-[290px]"><SignatureView sig={sig} compact /></PhoneFrame>
                  ) : (
                    <EmailFrame app={view} to="A valued customer" subject="Thank you" body={<p>It was great speaking with you today. I’ll follow up this week.</p>}><SignatureView sig={sig} /></EmailFrame>
                  )}
                </div>
                <h3 className="mt-4 text-2xl text-ink">{sig.brand.name} {sig.brand.line}</h3>
                <p className="mt-1 text-slate">{sig.note}</p>
              </article>
            ))}
            {items.length % 2 && view !== "Phone" ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] bg-peach p-8 text-center text-sienna">
                <h3 className="text-3xl">Yours goes here.</h3>
                <p className="mt-3 mb-6 max-w-xs leading-7">Your logo, your people and the message you want customers to see.</p>
                <CtaLink to="/getting-started" variant="warm">Create your company’s look</CtaLink>
              </div>
            ) : null}
          </div>
          <p className="mt-10 text-sm text-slate">The people and companies shown are fictional. Banners are updated when you choose. Scheduled and rotating banners are planned for Pro.</p>
        </div>
      </section>
      <CtaBand
        title="Found a style you like?"
        lead="Bring your logo, your colors and one thing worth promoting. That’s enough to begin."
        actions={<><CtaLink to="/getting-started" variant="warm">Get started</CtaLink><CtaLink to="/cost" variant="warm-outline">See what it costs</CtaLink></>}
      />
    </>
  )
}
