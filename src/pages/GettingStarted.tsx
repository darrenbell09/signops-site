import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, CtaLink, Faq, FeatureRow, PageHero } from "@/components/page-hero"
import { LaunchList, StartVisual } from "@/components/visuals"
import { FAQS } from "@/data/faqs"
import { GUIDE_URL } from "@/data/nav"
import { cn } from "cn"

const GUIDES = [
  { title: "Microsoft Azure", copy: "A natural choice if your company uses Microsoft 365.", file: "azure" },
  { title: "Google Cloud", copy: "A natural choice if your company uses Google Workspace.", file: "google-cloud" },
  { title: "Amazon AWS", copy: "Best if your business already has an Amazon account.", file: "aws" },
  { title: "Another provider", copy: "For a low-cost provider, or equipment you already own.", file: "vps" },
]

const NOTE = `Hi,

I'd like us to have matching email signatures across the company, and I'm looking at SignOps. It's free for one company and runs on our own systems.

Could you look at the setup guide and tell me what we'd need?
${GUIDE_URL}

Thanks`
const MAILTO = `mailto:?subject=${encodeURIComponent("Company email signatures: can you look at this?")}&body=${encodeURIComponent(NOTE)}`

async function copyNote() {
  try {
    await navigator.clipboard.writeText(NOTE)
    toast.success("Note copied. Paste it into an email or message.")
  } catch {
    toast.error("Your browser blocked copying. Use the email button instead.")
  }
}

export function GettingStartedPage() {
  return (
    <>
      <Toaster />
      <PageHero
        kicker="Get started"
        title="You choose the look. We’ll show your team the rest."
        lead="You don’t need to be technical to lead this. Decide how your company should look, then hand the setup to someone you trust."
        actions={<><CtaLink to={MAILTO}>Email it to your team</CtaLink><CtaLink to="/signatures" variant="outline">Choose a style first</CtaLink></>}
        visual={<StartVisual />}
      />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">Who does what.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["You", "Pick a style", "Choose your logo, colors and the message you want customers to see."],
              ["Your technical team", "Set it up", "They follow one of our guides and bring in your people."],
              ["A few colleagues", "Try it", "Send real emails from the computers and phones you use every day."],
              ["You", "Say go", "Approve the final look and roll it out to everyone."],
            ].map(([who, title, copy]) => <Card key={title}><CardHeader><p className="text-sm text-slate">{who}</p><CardTitle className="font-heading text-2xl">{title}</CardTitle></CardHeader><CardContent className="leading-7 text-slate">{copy}</CardContent></Card>)}
          </div>
          <div className="mt-20">
            <FeatureRow kicker="Your part" title="Five things to gather before you begin." visual={<LaunchList />}>
              <p>Most of the decisions are about your brand, not technology. With these in hand, you’ll have a finished design to react to much sooner.</p>
              <p>Starting with a few colleagues lets you catch anything odd before customers do.</p>
            </FeatureRow>
          </div>
        </div>
      </section>
      <section id="guides" className="bg-fog py-16 lg:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl leading-tight text-balance text-ink sm:text-4xl">For your technical team.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate">SignOps can run with any of these providers. Each guide goes step by step.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDES.map((guide) => (
              <Card key={guide.file}>
                <CardHeader><CardTitle className="font-heading text-2xl">{guide.title}</CardTitle></CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-5"><p className="leading-7 text-slate">{guide.copy}</p><a href={GUIDE_URL.replace(".md", `-${guide.file}.md`)} aria-label={`Open the ${guide.title} guide`} className={cn(buttonVariants({ variant: "outline" }), "self-start")}>Open the guide</a></CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-border bg-white p-6">
            <p className="max-w-xl leading-7 text-ink">Not sure who to ask? Copy a short note and send it to whoever looks after your company email.</p>
            <Button variant="outline" size="lg" className="h-11 px-5" onClick={copyNote}>Copy the note</Button>
          </div>
        </div>
      </section>
      <section className="pt-16 lg:pt-24">
        <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
          <h2 className="text-3xl leading-tight text-balance text-ink sm:text-4xl">Common questions.</h2>
          <Faq items={FAQS.start} />
        </div>
      </section>
      <CtaBand
        title="Want to know your email is safe first?"
        lead="See what SignOps can and can’t do with your company’s information."
        actions={<><CtaLink to="/security" variant="warm">Privacy and control</CtaLink><CtaLink to="/cost" variant="warm-outline">See what it costs</CtaLink></>}
      />
    </>
  )
}
