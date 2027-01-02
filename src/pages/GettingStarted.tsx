import { Link } from "react-router-dom"
import { toast } from "sonner"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, PageHero } from "@/components/page-hero"
import { cn } from "cn"

const GUIDES = [
  { id: "Az", title: "Azure", copy: "Start here for Microsoft 365.", href: "https://github.com/darrenbell09/signops/blob/main/docs/getting-started-azure.md" },
  { id: "AWS", title: "AWS", copy: "Five documented steps.", href: "https://github.com/darrenbell09/signops/blob/main/docs/getting-started-aws.md" },
  { id: "GCP", title: "Google Cloud", copy: "Six documented steps.", href: "https://github.com/darrenbell09/signops/blob/main/docs/getting-started-google-cloud.md" },
  { id: "VPS", title: "Linux VPS", copy: "Seven documented steps.", href: "https://github.com/darrenbell09/signops/blob/main/docs/getting-started-vps.md" },
]

export function GettingStartedPage() {
  return (
    <>
      <PageHero
        kicker="Get started"
        title="Install SignOps where you already run servers."
        lead="The public getting-started guide is written for an IT admin. Easy setup is the default."
        visual={<img src="/assets/signin.1ec88ea5d4.png" alt="SignOps sign-in" className="w-full rounded-[24px] border border-border" />}
      />
      <section className="py-16">
        <div className="wrap">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDES.map((guide) => (
              <Card key={guide.id}>
                <CardHeader>
                  <p className="text-sm text-slate">{guide.id}</p>
                  <CardTitle className="font-heading text-2xl">{guide.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate">{guide.copy}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={guide.href} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>Open guide</a>
                    <button
                      type="button"
                      className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                      onClick={async () => {
                        await navigator.clipboard.writeText(guide.href)
                        toast.success("Guide URL copied")
                      }}
                    >
                      Copy URL
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl text-ink">Then sign in as IT.</h2>
              <p className="mt-3 leading-7 text-slate">Enter the one-time setup code from the server logs, connect a directory or CSV, and sign in with Microsoft or Google. There is no shared admin password.</p>
            </div>
            <img src="/assets/connect.dfcb38e014.png" alt="Directory connect" className="w-full rounded-[24px] border border-border" />
          </div>
        </div>
      </section>
      <CtaBand
        title="Need the security posture first?"
        lead="Self-hosting, read-only sync, and least privilege are on the security page."
        actions={
          <>
            <Link to="/security" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>Security and hosting</Link>
            <a href="https://github.com/darrenbell09/signops/blob/main/docs/getting-started.md" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>Setup docs</a>
          </>
        }
      />
    </>
  )
}
