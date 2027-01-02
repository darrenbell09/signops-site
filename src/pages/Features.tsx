import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, PageHero } from "@/components/page-hero"
import { ClientFrame } from "@/components/signature-card"
import { SIGNATURES } from "@/data/signatures"
import { cn } from "cn"

export function FeaturesPage() {
  return (
    <>
      <PageHero
        kicker="Features"
        title="The console IT uses to lock every signature."
        lead="Design the template, sync people, assign by group or OU, then deliver through Gmail push, the Outlook add-in, or export."
        actions={
          <>
            <a href="https://signops-designer-demo.vercel.app" className={cn(buttonVariants())}>Try the designer</a>
            <Link to="/signatures" className={cn(buttonVariants({ variant: "outline" }))}>See signatures</Link>
          </>
        }
        visual={<img src="/assets/designer-hero.webp" alt="SignOps visual signature designer" className="w-full rounded-[24px] border border-border" />}
      />

      <section className="py-16">
        <div className="wrap space-y-16">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm text-slate">Designer</p>
              <h2 className="mt-2 text-3xl text-ink">Locked visual design, with client previews.</h2>
              <p className="mt-3 leading-7 text-slate">IT designs from blocks, then previews Outlook desktop, web, and mobile, in light and dark. A deliverability check is advisory.</p>
            </div>
            <img src="/assets/designer-hero.webp" alt="SignOps designer" className="w-full rounded-[24px] border border-border" />
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <img src="/assets/connect.dfcb38e014.png" alt="Directory connect" className="order-2 w-full rounded-[24px] border border-border lg:order-1" />
            <div className="order-1 lg:order-2">
              <p className="text-sm text-slate">Directory sync</p>
              <h2 className="mt-2 text-3xl text-ink">Read-only pull of people, groups, and OUs.</h2>
              <p className="mt-3 leading-7 text-slate">Microsoft 365 and Google Workspace sync never writes to the directory. CSV import is also available.</p>
            </div>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm text-slate">Assignment rules</p>
              <h2 className="mt-2 text-3xl text-ink">Groups and OUs choose the template.</h2>
              <p className="mt-3 leading-7 text-slate">Precedence is override, pin, group, OU, then org default. Sync records drift for IT to review.</p>
            </div>
            <Card>
              <CardHeader><CardTitle>Assignment rules</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                {[
                  ["1", "Override · Maya Chen", "Wins over every other rule"],
                  ["2", "Group · Sales", "Directory group match"],
                  ["3", "OU · Field", "Organizational unit match"],
                  ["4", "Org default", "Used when nothing else matches"],
                ].map(([n, title, copy]) => (
                  <div key={n} className="flex items-start gap-3 rounded-2xl bg-mist px-3 py-3">
                    <span className="text-slate">{n}</span>
                    <div>
                      <strong className="block text-ink">{title}</strong>
                      <span className="text-slate">{copy}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader><CardTitle>Northline kit</CardTitle></CardHeader>
                <CardContent className="text-slate">Maya Chen · VP, Product</CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Harbor kit</CardTitle></CardHeader>
                <CardContent className="text-slate">James Okonkwo · Account Director</CardContent>
              </Card>
            </div>
            <div>
              <p className="text-sm text-slate">Brand kits</p>
              <h2 className="mt-2 text-3xl text-ink">Subsidiaries and domains in one tenant.</h2>
              <p className="mt-3 leading-7 text-slate">Fallback order: employee kit, exact sender domain, template kit, then organization brand.</p>
            </div>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm text-slate">Legal notices</p>
              <h2 className="mt-2 text-3xl text-ink">Versioned text, with a hidden marker.</h2>
              <p className="mt-3 leading-7 text-slate">IT publishes the notice. The marker stops the server-side notice from stacking on replies.</p>
            </div>
            <Card>
              <CardHeader><CardTitle>Legal notice versions</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-slate">
                <div className="flex justify-between"><span>v4 published</span><Badge>Active</Badge></div>
                <div className="flex justify-between"><span>v3</span><span>Retired</span></div>
                <p>This message is confidential and intended only for the named recipient.</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Gmail push preview</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm text-slate">
                <p>Maya Chen · no signature → company standard</p>
                <p>James Okonkwo · no signature → field signature</p>
                <p>Confirm count required before any write.</p>
              </CardContent>
            </Card>
            <div>
              <p className="text-sm text-slate">Gmail push</p>
              <h2 className="mt-2 text-3xl text-ink">Preview the diff, then confirm the count.</h2>
              <p className="mt-3 leading-7 text-slate">SignOps writes signatures with gmail.settings.basic. Nothing is written until IT confirms.</p>
            </div>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm text-slate">Outlook add-in</p>
              <h2 className="mt-2 text-3xl text-ink">Insert the signature on compose.</h2>
              <p className="mt-3 leading-7 text-slate">The add-in is off by default and holds no Microsoft Graph permission. Docs record live verification in Outlook on the web. Test other clients in your tenant.</p>
            </div>
            <ClientFrame sig={SIGNATURES[0]} client="outlook" />
          </div>
        </div>
      </section>

      <section className="bg-fog py-16">
        <div className="wrap">
          <p className="text-sm text-slate">Pro and MSP</p>
          <h2 className="mt-2 text-3xl text-ink">Commercial extensions are labeled, and separate.</h2>
          <p className="mt-3 max-w-2xl text-slate">Private signops-pro is v0.1.0-alpha and wraps open core v0.4.0. The public core is v0.6.0. The public README still points to a waitlist.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card><CardHeader><CardTitle>Open core</CardTitle></CardHeader><CardContent className="text-slate">v0.6.0. Designer, directory sync, rules, brand kits, Gmail push, Outlook add-in, legal notices.</CardContent></Card>
            <Card><CardHeader><CardTitle>Pro alpha</CardTitle></CardHeader><CardContent className="text-slate">Private repository. Scheduled campaigns are listed there, not in the public core.</CardContent></Card>
            <Card><CardHeader><CardTitle>MSP alpha</CardTitle></CardHeader><CardContent className="text-slate">Private and early. This site does not sell an MSP plan.</CardContent></Card>
            <Card><CardHeader><CardTitle>Waitlist</CardTitle></CardHeader><CardContent className="text-slate">The public README points to a GitHub waitlist issue, not a checkout.</CardContent></Card>
          </div>
        </div>
      </section>

      <CtaBand
        title="See the signatures those templates can produce."
        lead="The gallery uses fictional people and Outlook-safe HTML."
        actions={
          <>
            <Link to="/signatures" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>Open the gallery</Link>
            <Link to="/compare" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>Compare with Exclaimer</Link>
          </>
        }
      />
    </>
  )
}
