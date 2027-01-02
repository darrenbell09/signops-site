import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, PageHero } from "@/components/page-hero"
import { cn } from "cn"

const ROWS = [
  ["Central signature management", "Yes. IT-owned locked templates.", "Yes."],
  ["Microsoft 365 and Google Workspace", "Yes.", "Yes. Also lists Exchange."],
  ["Directory-filled details", "CSV, Microsoft 365, Google Workspace. Read-only.", "Entra ID / Google Directory. Pro lists HRIS."],
  ["Designer", "IT-only visual designer, Classic, Raw HTML.", "Drag-and-drop designer."],
  ["Full signature on every device", "Not claimed. Gmail push, Outlook add-in, or export.", "Public pages say server-side imprint covers every device."],
  ["Mail rerouting through the vendor", "No SignOps cloud relay.", "Public pages say server-side uses mail-flow routing."],
  ["Self-hosted / open source", "Yes. Apache 2.0 open core.", "Hosted commercial product."],
  ["Published price", "Open core has no per-licensed-user fee. No public Pro price here.", "From $0.90 per user / month billed annually; minimum 10 users."],
  ["Scheduled campaigns and analytics", "Static banner in open core. Scheduled campaigns are private Pro alpha.", "Listed on Standard and Pro."],
  ["SOC 2 / ISO 27001", "Not claimed.", "Public pages claim SOC 2 Type II, ISO 27001, and ISO 27018."],
]

export function ComparePage() {
  return (
    <>
      <PageHero
        kicker="Comparison"
        title="SignOps and Exclaimer, compared without padding."
        lead="Exclaimer facts come from its public pages. SignOps facts come from the repositories."
        visual={<img src="/assets/overview.1bb0d8e1ef.png" alt="SignOps Overview console" className="w-full rounded-[24px] border border-border" />}
      />
      <section className="py-16">
        <div className="wrap">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Self-hosted", "SignOps runs on a server IT controls."],
              ["No mail relay", "Open core does not reroute mail through a SignOps cloud."],
              ["Coverage limit", "Full signatures use Gmail push, the Outlook add-in, or export."],
              ["No certifications claimed", "This site does not claim SOC 2 or ISO 27001."],
            ].map(([title, copy]) => (
              <Card key={title}>
                <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
                <CardContent className="text-slate">{copy}</CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 overflow-x-auto rounded-[24px] border border-border">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-mist text-ink">
                <tr>
                  <th className="px-4 py-3 font-medium">Buyer question</th>
                  <th className="px-4 py-3 font-medium">SignOps</th>
                  <th className="px-4 py-3 font-medium">Exclaimer, from its public pages</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([q, a, b]) => (
                  <tr key={q} className="border-t border-border align-top">
                    <td className="px-4 py-3 text-ink">{q}</td>
                    <td className="px-4 py-3 text-slate">{a}</td>
                    <td className="px-4 py-3 text-slate">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-slate">
            Choose SignOps when IT wants to own the server and accept that full-signature coverage depends on Gmail push, the Outlook add-in, or export. Choose a hosted platform such as Exclaimer when you need vendor-operated server-side stamping, published certifications, or campaign analytics today.
          </p>
        </div>
      </section>
      <CtaBand
        title="Read the cost page next."
        lead="Open core has no per-licensed-user fee. Hosting is still yours to run."
        actions={
          <>
            <Link to="/cost" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>See cost</Link>
            <Link to="/security" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>Security and hosting</Link>
          </>
        }
      />
    </>
  )
}
