import { CtaLink } from "@/components/page-hero"

export function NotFoundPage() {
  return (
    <section className="py-24">
      <div className="wrap max-w-2xl">
        <p className="text-sm text-slate">Page not found</p>
        <h1 className="mt-3 text-4xl text-balance text-ink sm:text-5xl">This page signed off early.</h1>
        <p className="mt-4 text-lg leading-8 text-slate">The link may be old or mistyped. Let’s get you back to something useful.</p>
        <div className="mt-7 flex flex-wrap gap-3"><CtaLink to="/">Go to the homepage</CtaLink><CtaLink to="/signatures" variant="outline">See signature examples</CtaLink></div>
      </div>
    </section>
  )
}
