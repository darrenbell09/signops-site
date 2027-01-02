import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BlurFade } from "@/components/ui/blur-fade"
import { CtaBand } from "@/components/page-hero"
import { ClientFrame } from "@/components/signature-card"
import { SIGNATURES } from "@/data/signatures"
import { cn } from "cn"

export function HomePage() {
  const featured = SIGNATURES[0]
  return (
    <>
      <section className="border-b border-border">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[0.78fr_1.22fr] lg:py-16">
          <BlurFade>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Microsoft 365</Badge>
              <Badge variant="secondary">Google Workspace</Badge>
              <Badge variant="secondary">Self-hosted</Badge>
            </div>
            <h1 className="mt-5 max-w-xl text-4xl leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
              Company signatures, owned by IT.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
              SignOps is the open-source control plane IT runs on its own server. Design locked signatures, fill them from the directory, and roll them out without asking people to paste HTML.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://github.com/darrenbell09/signops" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
                Get it on GitHub
              </a>
              <Link to="/signatures" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
                See signature gallery
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate">Apache 2.0 · Read-only directory sync · No per-licensed-user fee</p>
          </BlurFade>
          <BlurFade delay={0.08}>
            <figure className="overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_1px_0_rgba(23,25,28,0.04)]">
              <div className="flex items-center gap-2 border-b border-border bg-mist px-3 py-2">
                <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
                <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
                <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
                <span className="ml-2 truncate text-xs text-slate">SignOps designer · Outlook desktop preview</span>
              </div>
              <img
                src="/assets/designer-signature.webp"
                width={1540}
                height={1030}
                alt="Signature built in the SignOps designer: photo, name, title, company logo, contact details, social icons, and a campaign banner"
                className="block h-auto w-full"
              />
            </figure>
          </BlurFade>
        </div>
      </section>

      <section className="border-b border-border bg-fog py-16">
        <div className="wrap">
          <p className="text-sm text-slate">Designer</p>
          <h2 className="mt-2 max-w-3xl text-3xl text-ink sm:text-4xl">The real designer, with a full signature loaded.</h2>
          <p className="mt-3 max-w-2xl text-slate">Blocks for logo, photo, name, contact rows, social icons, and a banner. Outlook desktop, web, and mobile previews stay in the same editor.</p>
          <figure className="mt-8 overflow-hidden rounded-[24px] border border-border bg-white">
            <img
              src="/assets/designer-hero.webp"
              width={1600}
              height={1000}
              alt="SignOps designer showing the Bright Harbor signature with photo, logo, contact details, social icons, and campaign banner"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      </section>

      <section className="border-b border-border bg-fog">
        <div className="wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Apache 2.0 open core", "IT can read the code and run it."],
            ["Microsoft 365 and Google", "Directory sync and delivery paths for both."],
            ["Self-hosted", "No SignOps-hosted mailbox cloud in the open core."],
            ["Public source", "github.com/darrenbell09/signops"],
          ].map(([title, copy]) => (
            <div key={title}>
              <strong className="block text-sm text-ink">{title}</strong>
              <span className="mt-1 block text-sm text-slate">{copy}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <BlurFade>
            <img src="/assets/overview.1bb0d8e1ef.png" alt="SignOps Overview console" className="w-full rounded-[24px] border border-border" />
          </BlurFade>
          <BlurFade delay={0.06}>
            <p className="text-sm text-slate">What buyers ask for</p>
            <h2 className="mt-2 text-3xl text-ink sm:text-4xl">Central control, without a vendor cloud in the mail path.</h2>
            <p className="mt-4 text-base leading-7 text-slate">
              Review themes for Exclaimer, CodeTwo, and similar tools keep returning to branding, directory fill, and rollout. SignOps is built for those jobs, with the limits stated on this site.
            </p>
            <Link to="/features" className={cn(buttonVariants(), "mt-6 inline-flex")}>
              See the product visuals
            </Link>
          </BlurFade>
        </div>
      </section>

      <section className="bg-fog py-16">
        <div className="wrap">
          <p className="text-sm text-slate">Built for IT</p>
          <h2 className="mt-2 text-3xl text-ink sm:text-4xl">One locked design. Different jobs around it.</h2>
          <Tabs defaultValue="it" className="mt-8">
            <TabsList className="h-auto flex-wrap">
              <TabsTrigger value="it">IT</TabsTrigger>
              <TabsTrigger value="brand">Brand</TabsTrigger>
              <TabsTrigger value="legal">Legal notice</TabsTrigger>
              <TabsTrigger value="rollout">Rollout</TabsTrigger>
            </TabsList>
            <TabsContent value="it" className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl text-ink">IT keeps the keys</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
                  <li>Admin and viewer roles in the open core</li>
                  <li>Microsoft or Google IT sign-in</li>
                  <li>Audit log of admin actions</li>
                </ul>
              </div>
              <img src="/assets/signin.1ec88ea5d4.png" alt="SignOps sign-in" className="w-full rounded-[24px] border border-border" />
            </TabsContent>
            <TabsContent value="brand" className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl text-ink">Brand stays locked</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
                  <li>Visual designer, Classic, or Raw HTML</li>
                  <li>Multi-brand kits for domains or subsidiaries</li>
                  <li>Logos, photos, banners, and social icons</li>
                </ul>
              </div>
              <img src="/assets/designer-hero.webp" alt="SignOps designer" className="w-full rounded-[24px] border border-border" />
            </TabsContent>
            <TabsContent value="legal" className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl text-ink">Legal text is versioned</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
                  <li>IT publishes the notice</li>
                  <li>Hidden marker stops stacked replies</li>
                  <li>Server-side path covers the notice, not the full signature</li>
                </ul>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Legal notices</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate">
                  <div className="flex justify-between"><span>Version 4 · published</span><Badge>Active</Badge></div>
                  <div className="flex justify-between"><span>Version 3</span><span>Retired</span></div>
                  <div className="flex justify-between"><span>Dedup marker</span><Badge variant="secondary">On</Badge></div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="rollout" className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl text-ink">Delivery IT can review</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
                  <li>Gmail push with preview and confirm</li>
                  <li>Outlook add-in on compose, off by default</li>
                  <li>HTML export for IT-led install</li>
                </ul>
              </div>
              <img src="/assets/connect.dfcb38e014.png" alt="Directory connect" className="w-full rounded-[24px] border border-border" />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap">
          <p className="text-sm text-slate">How it works</p>
          <h2 className="mt-2 text-3xl text-ink sm:text-4xl">Design once. Fill from the directory. Deliver from IT.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Connect people", "CSV, Microsoft 365, or Google Workspace. Sync is read-only."],
              ["2", "Design", "Locked templates with Outlook desktop, web, and mobile previews."],
              ["3", "Assign", "Group and OU rules choose the template."],
              ["4", "Roll out", "Gmail push, Outlook add-in, export, and optional legal-notice scripts."],
            ].map(([n, title, copy]) => (
              <Card key={n}>
                <CardHeader>
                  <p className="text-sm text-slate">{n}</p>
                  <CardTitle className="font-heading text-2xl">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate">{copy}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fog py-16">
        <div className="wrap">
          <p className="text-sm text-slate">Signature gallery</p>
          <h2 className="mt-2 text-3xl text-ink sm:text-4xl">Fictional examples, rendered as email HTML.</h2>
          <p className="mt-3 max-w-2xl text-slate">Photos, logos, banners, and icons. These are marketing examples, not customer signatures. Static banners are an open-core designer block. Scheduled or rotating campaigns are private Pro alpha.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ClientFrame sig={featured} client="outlook" />
            <ClientFrame sig={SIGNATURES[1]} client="gmail" />
          </div>
          <Link to="/signatures" className={cn(buttonVariants(), "mt-6 inline-flex")}>
            Open the filterable gallery
          </Link>
        </div>
      </section>

      <CtaBand
        title="Compare it on the facts."
        lead="The comparison page uses SignOps repository evidence and Exclaimer’s public pages."
        actions={
          <>
            <Link to="/compare" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>
              SignOps vs Exclaimer
            </Link>
            <Link to="/getting-started" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>
              Get started
            </Link>
          </>
        }
      />
    </>
  )
}
