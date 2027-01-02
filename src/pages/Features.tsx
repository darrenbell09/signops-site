import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, CtaLink, FeatureRow, PageHero } from "@/components/page-hero"
import { ApprovalVisual, BrandControlVisual, DesignerVisual, DetailsVisual, LegalVersions, MultiBrandVisual, OutlookVisual, TeamsVisual } from "@/components/visuals"
import { WAITLIST_URL } from "@/data/nav"

export function FeaturesPage() {
  return (
    <>
      <PageHero
        kicker="Email signature software for Microsoft 365 and Google Workspace"
        title="Everything you need to look like one company."
        lead="Design a signature you’re proud of, give it to everyone, and keep it right as your business changes."
        actions={<><CtaLink to="/getting-started">Get started</CtaLink><CtaLink to="/signatures" variant="outline">See examples</CtaLink></>}
        visual={<DesignerVisual />}
      />
      <section className="py-16 lg:py-24">
        <div className="wrap space-y-20 lg:space-y-28">
          <FeatureRow kicker="Your design" title="Your brand, exactly as you meant it." visual={<BrandControlVisual />}>
            <p>Arrange your logo, photos, contact details, buttons and banner on screen. No code needed.</p>
            <p>Check how it looks on computers and phones, and on light and dark screens, before anyone uses it. Then lock it, so the design stays the design.</p>
          </FeatureRow>
          <FeatureRow flip kicker="Accurate details" title="Nobody types their own job title again." visual={<DetailsVisual />}>
            <p>Every employee’s details fill in from the Microsoft or Google accounts you already have. A spreadsheet works too.</p>
            <p>When someone moves up or changes number, update it in one place. SignOps can check for changes on a schedule you choose, and it never alters your company records.</p>
          </FeatureRow>
          <FeatureRow kicker="Different teams" title="The right signature for the right conversation." visual={<TeamsVisual />}>
            <p>Invite sales prospects to book a call. Point customers to your help center. Keep leadership simple.</p>
            <p>In Outlook, you can also use a shorter signature for replies, or for email between colleagues.</p>
          </FeatureRow>
          <FeatureRow flip kicker="Multiple brands" title="More than one brand? Give each its own look." visual={<MultiBrandVisual />}>
            <p>Run several brands or divisions inside one company, each with its own logo, colors and links. People get the look that matches the business they write for.</p>
          </FeatureRow>
          <FeatureRow kicker="Legal wording" title="One approved notice. No outdated copies." visual={<LegalVersions />}>
            <p>Publish your confidentiality or company wording once. When it changes, replace it once and keep the old version on record.</p>
            <p>Your technical team can also have Microsoft or Google add the notice to outgoing email automatically, including email sent from phones.</p>
          </FeatureRow>
          <FeatureRow flip kicker="In Gmail" title="Nothing changes until you say so." visual={<ApprovalVisual />}>
            <p>See who will be updated and what will change, then approve it. SignOps updates everyone’s Gmail signature for them.</p>
            <p>Nobody has to follow instructions, and nobody gets missed because they were too busy.</p>
          </FeatureRow>
          <FeatureRow kicker="In Outlook" title="They start writing. The signature is already there." visual={<OutlookVisual />}>
            <p>Your employee’s signature appears when they open a new message or a reply, so they see what the customer will see.</p>
            <p className="text-sm leading-6">We’ve confirmed this in Outlook on the web. Try the desktop and phone versions your team uses before a full launch.</p>
          </FeatureRow>
        </div>
      </section>
      <section id="pro" className="bg-fog py-16 lg:py-24">
        <div className="wrap">
          <Badge className="bg-sienna text-white">Pro</Badge>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">What’s planned for Pro.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate">These aren’t available to buy today. Join the waitlist to tell us which matters most to your business.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Scheduled campaigns", "Set banners to start, stop and rotate on their own, and see how many people click."],
              ["Second approval", "Ask another person to sign off before an important change goes out."],
              ["Several companies", "Look after signatures for a group of separate businesses or clients."],
              ["We run it for you", "Use SignOps without looking after the setup yourself."],
            ].map(([title, copy]) => (
              <Card key={title}><CardHeader><p className="text-xs font-medium text-sienna">Pro, planned</p><CardTitle className="font-heading text-2xl">{title}</CardTitle></CardHeader><CardContent className="leading-7 text-slate">{copy}</CardContent></Card>
            ))}
          </div>
          <div className="mt-8"><CtaLink to={WAITLIST_URL} variant="outline">Join the Pro waitlist</CtaLink></div>
        </div>
      </section>
      <CtaBand
        title="Picture your logo on it."
        lead="Browse nine finished designs for businesses like yours."
        actions={<><CtaLink to="/signatures" variant="warm">See the gallery</CtaLink><CtaLink to="/cost" variant="warm-outline">See what it costs</CtaLink></>}
      />
    </>
  )
}
