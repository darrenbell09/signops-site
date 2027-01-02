import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, PageHero } from "@/components/page-hero"
import { cn } from "cn"

export function SecurityPage() {
  return (
    <>
      <PageHero
        kicker="Security and self-hosting"
        title="Runs on a server you control."
        lead="This page does not claim SOC 2, ISO 27001, GDPR certification, or HIPAA compliance."
        visual={<img src="/assets/connect.dfcb38e014.png" alt="Read-only directory connect" className="w-full rounded-[24px] border border-border" />}
      />
      <section className="py-16">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["No SignOps mailbox cloud", "IT runs SignOps on infrastructure they control."],
            ["Read-only directory sync", "SignOps never writes to the directory."],
            ["Least privilege", "Gmail settings scope, no Graph permission on the add-in, generated legal-notice scripts."],
            ["IT sign-in only", "Microsoft Entra ID or Google Workspace. Audit log names the actor."],
          ].map(([title, copy]) => (
            <Card key={title}>
              <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
              <CardContent className="text-slate">{copy}</CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="bg-fog py-16">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm text-slate">Mail path</p>
            <h2 className="mt-2 text-3xl text-ink">Mail stays on your platform.</h2>
            <p className="mt-3 leading-7 text-slate">SignOps does not reroute company mail through a SignOps cloud to stamp signatures. Full signatures use Gmail push, the Outlook add-in, or export. The server-side path is for the legal notice.</p>
          </div>
          <Card>
            <CardHeader><CardTitle>Delivery paths</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Gmail push</span><span>Full signature</span></div>
              <div className="flex justify-between"><span>Outlook add-in</span><span>Full signature</span></div>
              <div className="flex justify-between"><span>HTML export</span><span>Full signature</span></div>
              <div className="flex justify-between"><span>Server-side notice</span><span>Legal notice only</span></div>
            </CardContent>
          </Card>
        </div>
      </section>
      <CtaBand
        title="Evaluate it from the source."
        lead="The public repository is the authority for what SignOps can do."
        actions={
          <>
            <a href="https://github.com/darrenbell09/signops" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>Open GitHub</a>
            <Link to="/compare" className={cn(buttonVariants({ variant: "outline" }), "border-sienna text-sienna")}>What SignOps does not claim</Link>
          </>
        }
      />
    </>
  )
}
