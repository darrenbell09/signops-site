import { Link } from "react-router-dom"
import { PLAN_LINKS, PRODUCT_LINKS, WAITLIST_URL } from "@/data/nav"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-fog">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2 text-ink">
            <img src="/assets/logo-a.svg" width={24} height={24} alt="" />
            <span className="font-medium">SignOps</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate">Matching, professional email signatures for your whole company.</p>
        </div>
        {[["Product", PRODUCT_LINKS], ["Plan", PLAN_LINKS]].map(([heading, links]) => (
          <div key={heading as string}>
            <h2 className="text-sm font-medium text-ink">{heading as string}</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate">{(links as typeof PLAN_LINKS).map((item) => <Link key={item.to} to={item.to} className="hover:text-ink">{item.label}</Link>)}</div>
          </div>
        ))}
        <div>
          <h2 className="text-sm font-medium text-ink">More</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate">
            <Link to="/getting-started#guides" className="hover:text-ink">Setup guides</Link>
            <Link to="/features#pro" className="hover:text-ink">What’s planned for Pro</Link>
            <a href={WAITLIST_URL} className="hover:text-ink">Pro waitlist</a>
          </div>
        </div>
      </div>
      <div className="wrap border-t border-border py-5 text-sm leading-6 text-slate">© SignOps. Works with Microsoft 365 and Google Workspace. People and companies shown are fictional examples.</div>
    </footer>
  )
}
