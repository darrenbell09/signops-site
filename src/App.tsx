import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const HomePage = lazy(() => import("@/pages/Home").then((m) => ({ default: m.HomePage })))
const FeaturesPage = lazy(() => import("@/pages/Features").then((m) => ({ default: m.FeaturesPage })))
const SignaturesPage = lazy(() => import("@/pages/Signatures").then((m) => ({ default: m.SignaturesPage })))
const ComparePage = lazy(() => import("@/pages/Compare").then((m) => ({ default: m.ComparePage })))
const CostPage = lazy(() => import("@/pages/Cost").then((m) => ({ default: m.CostPage })))
const GettingStartedPage = lazy(() => import("@/pages/GettingStarted").then((m) => ({ default: m.GettingStartedPage })))
const SecurityPage = lazy(() => import("@/pages/Security").then((m) => ({ default: m.SecurityPage })))
const NotFoundPage = lazy(() => import("@/pages/NotFound").then((m) => ({ default: m.NotFoundPage })))

export default function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">
          <Suspense fallback={<div className="wrap py-16 text-slate">Loading…</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/features.html" element={<FeaturesPage />} />
              <Route path="/signatures" element={<SignaturesPage />} />
              <Route path="/signatures.html" element={<SignaturesPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/compare.html" element={<ComparePage />} />
              <Route path="/cost" element={<CostPage />} />
              <Route path="/cost.html" element={<CostPage />} />
              <Route path="/getting-started" element={<GettingStartedPage />} />
              <Route path="/getting-started.html" element={<GettingStartedPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/security.html" element={<SecurityPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <SiteFooter />
        <Toaster />
      </BrowserRouter>
    </TooltipProvider>
  )
}
