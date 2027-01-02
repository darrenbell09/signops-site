import { useState } from "react"
import { Link } from "react-router-dom"
import NumberFlow from "@number-flow/react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { CtaBand, PageHero } from "@/components/page-hero"
import { cn } from "cn"

export function CostPage() {
  const [users, setUsers] = useState(50)
  const billedUsers = Math.max(users, 10)
  const exclaimerAnnual = billedUsers * 0.9 * 12

  return (
    <>
      <PageHero
        kicker="Cost"
        title="The open core has no per-user license fee."
        lead="You run the software yourself. This page states only what the repositories support."
        visual={<img src="/assets/overview.1bb0d8e1ef.png" alt="SignOps Overview console" className="w-full rounded-[24px] border border-border" />}
      />
      <section className="py-16">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-peach text-sienna ring-0">
            <CardHeader><CardTitle>Open core</CardTitle></CardHeader>
            <CardContent><strong className="font-heading text-3xl">Apache 2.0</strong><p className="mt-2">The public README says the single-organization core is free.</p></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Your hosting</CardTitle></CardHeader>
            <CardContent><strong className="font-heading text-3xl">Your bill</strong><p className="mt-2 text-slate">You still pay for the server, domain, and backups.</p></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Pro and MSP</CardTitle></CardHeader>
            <CardContent><strong className="font-heading text-3xl">No public price</strong><p className="mt-2 text-slate">Private alpha. This site does not invent a Pro price.</p></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Exclaimer, public</CardTitle></CardHeader>
            <CardContent><strong className="font-heading text-3xl">From $0.90</strong><p className="mt-2 text-slate">Per user / month billed annually, minimum 10 users, from its public pricing.</p></CardContent>
          </Card>
        </div>

        <Card className="wrap mt-10">
          <CardHeader>
            <CardTitle className="font-heading text-3xl">License comparison, not a hosting quote</CardTitle>
          </CardHeader>
          <CardContent>
            <label className="text-sm text-slate" htmlFor="user-count">People who need a signature</label>
            <div className="mt-3 flex items-center gap-4">
              <Slider
                id="user-count"
                aria-label="People who need a signature"
                min={10}
                max={500}
                value={[users]}
                onValueChange={(value) => {
                  const next = Array.isArray(value) ? value[0] : value
                  if (typeof next === "number") setUsers(next)
                }}
              />
              <span className="w-16 text-right font-medium text-ink">
                <span className="sr-only">{users} people</span>
                <NumberFlow value={users} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] bg-mist p-5">
                <p className="text-sm text-slate">SignOps open-core license</p>
                <p className="mt-2 font-heading text-4xl text-ink">
                  <span className="sr-only">0 dollars</span>
                  <span aria-hidden="true">$<NumberFlow value={0} /></span>
                </p>
                <p className="mt-2 text-sm text-slate">No per-licensed-user fee. Hosting is separate and not priced here.</p>
              </div>
              <div className="rounded-[20px] bg-mist p-5">
                <p className="text-sm text-slate">Exclaimer public annual license, from $0.90</p>
                <p className="mt-2 font-heading text-4xl text-ink">
                  <span className="sr-only">{exclaimerAnnual} dollars</span>
                  <span aria-hidden="true">$<NumberFlow value={exclaimerAnnual} format={{ maximumFractionDigits: 0 }} /></span>
                </p>
                <p className="mt-2 text-sm text-slate">Uses the public starting price and the 10-user minimum. Actual plans can cost more.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      <CtaBand
        title="Start from the public repository."
        lead="Clone SignOps, or open the designer demo first."
        actions={
          <>
            <a href="https://github.com/darrenbell09/signops" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>Get it on GitHub</a>
            <Link to="/getting-started" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>Get started</Link>
          </>
        }
      />
    </>
  )
}
