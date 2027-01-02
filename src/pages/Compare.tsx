import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, CtaLink, Faq, PageHero } from "@/components/page-hero"
import { FAQS } from "@/data/faqs"
import { CompareVisual } from "@/components/visuals"

const ROWS = [
  ["One locked design for the whole company", "Yes", "Yes"],
  ["Works with Microsoft 365 and Google Workspace", "Yes", "Yes, plus Microsoft Exchange"],
  ["Employee details fill in automatically", "Yes, from Microsoft, Google or a spreadsheet", "Yes, from Microsoft, Google or some HR systems"],
  ["Design it on screen, without code", "Yes", "Yes"],
  ["Different signatures for different teams", "Yes", "Yes"],
  ["Software price", "Free for one company, whatever its size. You pay to run it.", "From $0.90 per person a month, billed yearly, with a 10-person minimum"],
  ["Where it runs", "On your own systems", "On Exclaimer’s systems"],
  ["Who looks after it", "You, or someone you trust", "Exclaimer, with a support team"],
  ["Full signature on every device", "Supported in Outlook and Gmail, including the Outlook and Gmail apps on phones. Legal wording can be added to all outgoing email.", "Yes, when signatures are added after sending"],
  ["Scheduled campaigns and click results", "Planned for Pro. You can add and change a banner yourself today.", "Yes, on higher plans"],
  ["Independent security certificates", "None", "SOC 2 Type II, ISO 27001 and ISO 27018"],
]

const choose = (title: string, items: string[], className: string) => (
  <div className={`rounded-[24px] p-7 sm:p-9 ${className}`}>
    <h2 className="text-3xl">{title}</h2>
    <ul className="mt-5 space-y-3 leading-7">{items.map((item) => <li key={item} className="flex gap-3"><span className="mt-3 size-1.5 shrink-0 rounded-full bg-current" />{item}</li>)}</ul>
  </div>
)

export function ComparePage() {
  return (
    <>
      <PageHero
        kicker="An Exclaimer alternative"
        title="Both make you look good. Here’s how to choose."
        lead="Exclaimer is an established service that runs everything for you. SignOps gives you the same polished, locked-down look on your own terms, without a fee for every employee."
        actions={<><CtaLink to="/getting-started">Get started</CtaLink><CtaLink to="/cost" variant="outline">Compare the cost</CtaLink></>}
        visual={<CompareVisual />}
      />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">Where SignOps stands out.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["A fee that doesn’t grow", "Hire as many people as you like. The software stays free for your company."],
              ["Email that stays yours", "Your messages don’t pass through us on their way to customers."],
              ["Changes you approve", "See who will be updated in Gmail before anything changes."],
              ["Nothing to lock you in", "You run your own copy, so it keeps working on your terms."],
            ].map(([title, copy]) => <Card key={title}><CardHeader><CardTitle className="font-heading text-2xl">{title}</CardTitle></CardHeader><CardContent className="leading-7 text-slate">{copy}</CardContent></Card>)}
          </div>

          <h2 className="mt-20 max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">The details, side by side.</h2>
          <div className="mt-8 overflow-hidden rounded-[24px] border border-border">
            <table className="w-full text-left">
              <thead className="hidden bg-mist text-ink md:table-header-group">
                <tr><th className="w-[30%] px-6 py-4 font-medium">What you’re buying</th><th className="w-[35%] px-6 py-4 font-medium">SignOps</th><th className="px-6 py-4 font-medium">Exclaimer</th></tr>
              </thead>
              <tbody>
                {ROWS.map(([question, ours, theirs]) => (
                  <tr key={question} className="block border-t border-border px-5 py-5 align-top first:border-t-0 md:table-row md:p-0">
                    <th scope="row" className="block font-medium text-ink md:table-cell md:px-6 md:py-5">{question}</th>
                    <td className="mt-3 block leading-6 text-ink md:mt-0 md:table-cell md:px-6 md:py-5"><span className="mb-0.5 block text-xs text-slate md:hidden">SignOps</span>{ours}</td>
                    <td className="mt-3 block leading-6 text-slate md:mt-0 md:table-cell md:px-6 md:py-5"><span className="mb-0.5 block text-xs md:hidden">Exclaimer</span>{theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate">Exclaimer details come from its public website, checked January 2, 2027. SignOps is not connected with Exclaimer.</p>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {choose("Choose SignOps if", ["You want a consistent brand without paying per person", "You’d rather keep your email and employee details on your own systems", "You have someone who can handle the first setup and look after it"], "bg-[#0B3D2E] text-white")}
            {choose("Choose Exclaimer if", ["You want another company to run it for you", "You need the full signature in every email app, not only Outlook and Gmail", "Your customers require security certificates, or you need campaign results today"], "bg-mist text-ink")}
          </div>
        </div>
      </section>
      <section className="pt-16 lg:pt-24">
        <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
          <h2 className="text-3xl leading-tight text-balance text-ink sm:text-4xl">Common questions.</h2>
          <Faq items={FAQS.compare} />
        </div>
      </section>
      <CtaBand
        title="See what the difference is worth."
        lead="Move the slider to your team size and compare yearly software fees."
        actions={<><CtaLink to="/cost" variant="warm">Compare the cost</CtaLink><CtaLink to="/security" variant="warm-outline">How we protect your email</CtaLink></>}
      />
    </>
  )
}
