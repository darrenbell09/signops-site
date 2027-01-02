import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CtaBand, PageHero } from "@/components/page-hero"
import { ClientFrame } from "@/components/signature-card"
import { FILTERS, SIGNATURES } from "@/data/signatures"
import { cn } from "cn"

type Client = "outlook" | "gmail" | "mobile"

export function SignaturesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all")
  const [client, setClient] = useState<Client>("outlook")
  const items = useMemo(
    () => SIGNATURES.filter((item) => filter === "all" || item.tag === filter),
    [filter],
  )

  return (
    <>
      <PageHero
        kicker="Signature gallery"
        title="Nine layouts, shown in the client people use."
        lead="Filter by industry and switch Outlook, Gmail, or mobile frames. People and companies are fictional. Each example includes a photo, name, title, logo, contact details, social icons, and a static campaign banner."
        actions={
          <>
            <a href="https://signops-designer-demo.vercel.app" className={cn(buttonVariants())}>Try the designer</a>
            <Link to="/features" className={cn(buttonVariants({ variant: "outline" }))}>See features</Link>
          </>
        }
        visual={<ClientFrame sig={SIGNATURES[0]} client="outlook" />}
      />

      <section className="py-12">
        <div className="wrap">
          <div className="rounded-[24px] bg-peach px-5 py-4 text-sienna">
            Static banners are an open-core designer block. Scheduled or rotating campaigns are private Pro alpha, not a public-core feature.
          </div>
          <div className="mt-6 flex flex-wrap gap-2" role="toolbar" aria-label="Filter signatures">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm",
                  filter === item.id ? "border-ink bg-ink text-white" : "border-border bg-white text-ink",
                )}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="toolbar" aria-label="Mail client frame">
            {(["outlook", "gmail", "mobile"] as const).map((item) => (
              <button
                key={item}
                type="button"
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm capitalize",
                  client === item ? "border-ink bg-ink text-white" : "border-border bg-white text-ink",
                )}
                aria-pressed={client === item}
                onClick={() => setClient(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate">{items.length} fictional example{items.length === 1 ? "" : "s"}</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {items.map((sig) => (
              <Card key={sig.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="font-heading text-2xl">{sig.company}</CardTitle>
                      <p className="text-sm text-slate">{sig.person} · {sig.department}</p>
                    </div>
                    <Badge variant="secondary">Static banner</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ClientFrame sig={sig} client={client} />
                </CardContent>
                <CardFooter className="text-sm text-slate">Fictional example in table-based HTML.</CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Design a locked template in the browser."
        lead="The public designer demo uses sample Bright Harbor data."
        actions={
          <a href="https://signops-designer-demo.vercel.app" className={cn(buttonVariants(), "bg-sienna text-white hover:bg-sienna/90")}>
            Open the designer
          </a>
        }
      />
    </>
  )
}
