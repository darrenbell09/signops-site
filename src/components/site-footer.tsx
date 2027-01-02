import { Link } from "react-router-dom"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-fog">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-ink">
            <img src="/assets/logo-a.svg" width={24} height={24} alt="" />
            <span className="font-medium">SignOps</span>
          </Link>
          <p className="mt-3 text-sm text-slate">Open-source email signatures, owned by IT. DEV preview only.</p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Product</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate">
            <Link to="/features">Features</Link>
            <Link to="/signatures">Signature gallery</Link>
            <Link to="/compare">Compare</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Evaluate</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate">
            <Link to="/cost">Cost</Link>
            <Link to="/getting-started">Get started</Link>
            <Link to="/security">Security</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Run it</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate">
            <a href="https://github.com/darrenbell09/signops">GitHub</a>
            <a href="https://github.com/darrenbell09/signops/releases/latest">Latest release</a>
            <a href="https://github.com/darrenbell09/signops/blob/main/docs/getting-started.md">Setup docs</a>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Honest notes</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate">
            <Link to="/compare">What SignOps does not claim</Link>
            <a href="https://github.com/darrenbell09/signops/issues/new?template=pro_msp_waitlist.yml">Pro / MSP waitlist</a>
          </div>
        </div>
      </div>
      <div className="wrap border-t border-border py-5 text-sm text-slate">
        © SignOps · Apache 2.0 open core · Microsoft 365 and Google Workspace · Live site remains at signops.darrenbell.net
      </div>
    </footer>
  )
}
