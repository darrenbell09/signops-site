import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, CtaLink, FeatureRow, PageHero } from "@/components/page-hero"
import { HistoryVisual, MailPathVisual } from "@/components/visuals"

export function SecurityPage() {
  return (
    <>
      <PageHero
        kicker="Private email signature management"
        title="Better signatures. Same private email."
        lead="SignOps improves how your email looks without putting another company between you and your customers."
        actions={<><CtaLink to="/getting-started">Get started</CtaLink><CtaLink to="/compare" variant="outline">Compare with Exclaimer</CtaLink></>}
        visual={<MailPathVisual />}
      />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">Built so you stay in charge.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["It runs with you", "SignOps lives on your own systems. We don’t hold a copy of your email or your employee list."],
              ["It doesn’t read email", "SignOps adds signatures. It doesn’t read, collect or store your team’s messages."],
              ["It leaves records alone", "Names and titles are looked up, never changed, in your Microsoft or Google accounts."],
              ["You choose who has access", "People sign in with their work account. Some can make changes, and others can only look."],
            ].map(([title, copy]) => <Card key={title}><CardHeader><CardTitle className="font-heading text-2xl">{title}</CardTitle></CardHeader><CardContent className="leading-7 text-slate">{copy}</CardContent></Card>)}
          </div>
          <div className="mt-20">
            <FeatureRow kicker="A clear record" title="Know who changed what, and when." visual={<HistoryVisual />}>
              <p>Every change made in SignOps is recorded with the name of the person who made it. If a new logo or legal notice appears, you won’t have to wonder where it came from.</p>
            </FeatureRow>
          </div>
        </div>
      </section>
      <section className="bg-fog py-16 lg:py-24">
        <div className="wrap grid gap-5 lg:grid-cols-2">
          <div className="rounded-[24px] bg-white p-7 sm:p-9">
            <h2 className="text-3xl text-ink">What to know before you decide</h2>
            <ul className="mt-5 space-y-4 leading-7 text-slate">
              <li>SignOps doesn’t hold independent security certificates such as SOC 2 or ISO 27001. If your customers require them, factor that in.</li>
              <li>Because it runs on your systems, your company is responsible for updates and backups.</li>
              <li>A signature design doesn’t make your business compliant by itself. Ask your legal adviser which wording you need.</li>
            </ul>
          </div>
          <div className="rounded-[24px] bg-white p-7 sm:p-9">
            <h2 className="text-3xl text-ink">For your technical team</h2>
            <ul className="mt-5 space-y-4 leading-7 text-slate">
              <li>People sign in with Microsoft or Google. There’s no shared password.</li>
              <li>In Google Workspace, the permission used to update signatures also covers a few other mailbox settings. It doesn’t allow anyone to read email.</li>
              <li>In Outlook, the signature is added while the person is writing. Full details are in the setup guides.</li>
            </ul>
          </div>
        </div>
      </section>
      <CtaBand
        title="Look more professional. Give nothing away."
        lead="See what you’ll need to bring SignOps into your company."
        actions={<><CtaLink to="/getting-started" variant="warm">Get started</CtaLink><CtaLink to="/features" variant="warm-outline">See the features</CtaLink></>}
      />
    </>
  )
}
