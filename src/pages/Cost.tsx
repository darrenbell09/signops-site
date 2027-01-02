import { useState } from "react"
import NumberFlow from "@number-flow/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { CtaBand, CtaLink, Faq, PageHero } from "@/components/page-hero"
import { FAQS } from "@/data/faqs"
import { CostVisual } from "@/components/visuals"

export function CostPage() {
  const [users, setUsers] = useState(50)
  const exclaimerAnnual = Math.round(Math.max(users, 10) * 0.9 * 12)

  return (
    <>
      <PageHero
        kicker="What email signature management costs"
        title="Grow your team. Not your signature bill."
        lead="SignOps is free for one company, however many people you employ. No seats to count, and no surprise when you hire."
        actions={<><CtaLink to="/getting-started">Get started</CtaLink><CtaLink to="/compare" variant="outline">Compare with Exclaimer</CtaLink></>}
        visual={<CostVisual />}
      />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">What you pay, in plain terms.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["The software", "$0", "Everything on our features page for one company, except what’s marked Pro.", true],
              ["Running it", "Your provider’s price", "You pay a provider of your choice for the space SignOps runs on. The amount depends on who you pick.", false],
              ["Setting it up", "Your team’s time", "Use someone in-house, or the outside help you already trust. Our guides are free.", false],
            ].map(([title, price, copy, warm]) => (
              <Card key={String(title)} className={warm ? "bg-peach text-sienna ring-0" : ""}>
                <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
                <CardContent><strong className="font-heading text-3xl font-normal">{price}</strong><p className={`mt-3 leading-7 ${warm ? "" : "text-slate"}`}>{copy}</p></CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 rounded-[28px] bg-[#0B3D2E] p-6 text-white sm:p-12">
            <h2 className="max-w-xl text-3xl leading-tight text-balance sm:text-4xl">How much would you pay per person elsewhere?</h2>
            <div className="mt-8 flex items-baseline justify-between"><label className="text-white/80" htmlFor="user-count">People in your company</label>
              <span className="font-heading text-4xl"><span className="sr-only">{users}</span><NumberFlow value={users} aria-hidden="true" /></span>
            </div>
            <div className="mt-4 [&_[data-slot=slider-range]]:bg-[#E9A15B] [&_[data-slot=slider-track]]:bg-white/25">
              <Slider id="user-count" aria-label="People in your company" min={10} max={500} value={[users]} onValueChange={(value) => { const next = Array.isArray(value) ? value[0] : value; if (typeof next === "number") setUsers(next) }} />
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] bg-white p-6 text-ink"><p className="text-sm text-slate">SignOps software, per year</p><p className="mt-2 font-heading text-5xl">$0</p><p className="mt-3 text-sm text-slate">Running costs and setup are separate.</p></div>
              <div className="rounded-[20px] bg-white/10 p-6"><p className="text-sm text-white/80">Exclaimer, per year, from</p><p className="mt-2 font-heading text-5xl"><span className="sr-only">{exclaimerAnnual} dollars</span><span aria-hidden="true">$<NumberFlow value={exclaimerAnnual} /></span></p><p className="mt-3 text-sm text-white/80">At its lowest published price, and it runs the service for you.</p></div>
            </div>
            <p className="mt-5 text-sm text-white/80">Based on $0.90 per person a month, billed yearly, from Exclaimer’s website on January 2, 2027. Higher plans cost more.</p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 className="text-3xl leading-tight text-balance text-ink sm:text-4xl">Before you ask.</h2>
            <Faq items={FAQS.cost} />
          </div>
        </div>
      </section>
      <CtaBand
        title="A better-looking company for a fee of zero."
        lead="Find out what you’ll need, and who should help."
        actions={<><CtaLink to="/getting-started" variant="warm">Get started</CtaLink><CtaLink to="/features" variant="warm-outline">See what’s included</CtaLink></>}
      />
    </>
  )
}
