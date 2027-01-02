import type { ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CtaBand, CtaLink, Faq } from "@/components/page-hero"
import { EmailFrame, SignatureView } from "@/components/signature"
import { BeforeAfter, CampaignStack, HiringVisual, LegalVisual, SalesVisual } from "@/components/visuals"
import { SignatureBuild } from "@/components/signature-build"
import { FAQS } from "@/data/faqs"
import { TEASERS } from "@/data/signatures"

const TEAMS: { id: string; tab: string; title: string; lead: string; points: string[]; visual: ReactNode }[] = [
  {
    id: "marketing", tab: "Marketing", title: "Promote what matters in email you already send.",
    lead: "Your team writes to customers all day. Turn company signatures into a campaign for your next event, launch or offer.",
    points: ["Add a clickable banner to the company signature", "Keep logos, colors and links exactly right", "Change the design once instead of asking everyone to"],
    visual: <CampaignStack />,
  },
  {
    id: "sales", tab: "Sales", title: "Help every salesperson look like the safe choice.",
    lead: "A friendly photo, a direct number and an easy next step make it simpler for a buyer to say yes.",
    points: ["Show a real face and a direct line", "Add a button that leads to your booking page", "Give sales a different signature from everyone else"],
    visual: <SalesVisual />,
  },
  {
    id: "people", tab: "HR", title: "Make new people look at home from the start.",
    lead: "When a new hire is in your company records, their name, title and number are ready to drop into the company design.",
    points: ["No instructions to send on day one", "New titles and numbers carry through", "Share open roles with everyone you email"],
    visual: <HiringVisual />,
  },
  {
    id: "legal", tab: "Legal", title: "Put the right wording under your company’s name.",
    lead: "Stop relying on people to paste the latest legal text. Approve it once and use the same wording company-wide.",
    points: ["One approved version in use at a time", "Earlier versions kept on record", "Designed so long conversations don’t fill up with repeats"],
    visual: <LegalVisual />,
  },
]

export function HomePage() {
  return (
    <>
      <section className="overflow-hidden border-b border-border">
        <div className="wrap grid items-center gap-12 py-12 *:min-w-0 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:pt-10 lg:pb-16">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Works with Microsoft 365</Badge>
              <Badge variant="secondary">Works with Google Workspace</Badge>
            </div>
            <h1 className="mt-5 max-w-xl text-[2.6rem] leading-[1.08] text-balance text-ink sm:text-5xl lg:text-6xl">Make every employee’s email look like your brand.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">SignOps makes company email signatures simple. Approve one polished design, and everyone’s details fill in for them. No pasting. No freelancing. No chasing.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CtaLink to="/getting-started">Get started</CtaLink>
              <CtaLink to="/signatures" variant="outline">See signature examples</CtaLink>
            </div>
            <p className="mt-5 text-sm text-slate">Free for one company. No per-person fee.</p>
          </div>
          <SignatureBuild />
        </div>
      </section>

      <section className="border-b border-border bg-fog">
        <div className="wrap grid gap-6 py-9 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["One look", "Every signature follows the design you approved."],
            ["Right details", "Names, titles and numbers come from your company records."],
            ["More reach", "Everyday email carries your latest news and offers."],
            ["Less hassle", "Nobody has to build or fix their own signature."],
          ].map(([title, copy]) => (
            <div key={title}><strong className="block font-heading text-xl font-normal text-ink">{title}</strong><span className="mt-1 block text-sm leading-6 text-slate">{copy}</span></div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-3xl text-3xl leading-tight text-balance text-ink sm:text-5xl">Your customers see your company one email at a time.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate">Old logos, wrong numbers and homemade designs make a good business look careless. SignOps replaces the patchwork with one confident brand.</p>
          <div className="reveal mt-10"><BeforeAfter /></div>
        </div>
      </section>

      <section className="bg-fog py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">One signature. A win for every team.</h2>
          <Tabs defaultValue="marketing" className="mt-8">
            <TabsList className="h-auto flex-wrap">{TEAMS.map((team) => <TabsTrigger key={team.id} value={team.id} className="px-4 py-2">{team.tab}</TabsTrigger>)}</TabsList>
            {TEAMS.map((team) => (
              <TabsContent key={team.id} value={team.id} keepMounted className="mt-8 grid items-center gap-8 text-base *:min-w-0 [&[hidden]]:hidden lg:grid-cols-2 lg:gap-16">
                <div>
                  <h3 className="max-w-md text-3xl leading-tight text-balance text-ink">{team.title}</h3>
                  <p className="mt-4 max-w-lg leading-7 text-slate">{team.lead}</p>
                  <ul className="mt-5 space-y-3 text-ink">{team.points.map((point) => <li key={point} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sienna" />{point}</li>)}</ul>
                </div>
                {team.visual}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">From mismatched to matching in four steps.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Bring in your people", "Use the Microsoft or Google accounts you already have, or a simple spreadsheet."],
              ["2", "Approve your design", "Choose your logo, colors, photos, banner and legal wording. Then lock it."],
              ["3", "Match designs to teams", "Keep one look for everyone, or give sales, support and leadership their own."],
              ["4", "Go live", "Start with a small group. When you’re happy, roll it out to the whole company."],
            ].map(([n, title, copy]) => (
              <Card key={n}>
                <CardHeader><p className="text-sm text-slate">Step {n}</p><CardTitle className="font-heading text-2xl">{title}</CardTitle></CardHeader>
                <CardContent className="leading-7 text-slate">{copy}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B3D2E] py-16 text-white lg:py-24">
        <div className="wrap">
          <h2 className="max-w-3xl text-3xl leading-tight text-balance sm:text-5xl">Your brand. Your email. Your call.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["Grow without a growing bill", "Add your tenth employee or your two-hundredth. The SignOps software fee stays at zero."],
              ["Keep your email private", "SignOps runs on your own systems, so your email never passes through us."],
              ["Stay in control", "Only the people you choose can change a design, and there’s a record of what they did."],
            ].map(([title, copy]) => <div key={title} className="border-t border-white/30 pt-5"><h3 className="text-2xl">{title}</h3><p className="mt-3 leading-7 text-white/80">{copy}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-fog py-16 lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">Signatures worth signing off with.</h2><p className="mt-3 max-w-xl leading-7 text-slate">Classic or colorful, with photos or without. Make it yours, then give it to everyone.</p></div>
            <CtaLink to="/signatures" variant="outline">Browse the gallery</CtaLink>
          </div>
          <div className="mt-8 grid gap-6 *:min-w-0 lg:grid-cols-2">
            <EmailFrame to="Ruth Alvarez" subject="Your first drawings" body={<p>Ruth, these are ready for you. I think you’ll love the light in the kitchen.</p>}><SignatureView sig={TEASERS[0]} /></EmailFrame>
            <EmailFrame app="Gmail" to="Dev Patel" subject="Your delivery window" body={<p>Hi Dev, your order is on the van and will be with you by 2pm.</p>}><SignatureView sig={TEASERS[1]} /></EmailFrame>
          </div>
        </div>
      </section>

      <section className="pt-16 lg:pt-24">
        <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
          <h2 className="text-3xl leading-tight text-balance text-ink sm:text-4xl">Good questions, straight answers.</h2>
          <Faq items={FAQS.home} />
        </div>
      </section>

      <CtaBand
        title="Your next email could look a lot better."
        lead="See what SignOps takes to set up, or weigh it against Exclaimer first."
        actions={<><CtaLink to="/getting-started" variant="warm">Get started</CtaLink><CtaLink to="/compare" variant="warm-outline">Compare with Exclaimer</CtaLink></>}
      />
    </>
  )
}
