import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"

export function NotFoundPage() {
  return (
    <section className="py-24">
      <div className="wrap max-w-2xl">
        <p className="text-sm text-slate">404</p>
        <h1 className="mt-3 text-4xl text-ink sm:text-5xl">That page is not on this DEV site.</h1>
        <p className="mt-4 text-lg text-slate">The live SignOps site is unchanged. Use the links below to get back to the preview.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className={cn(buttonVariants())}>Back to home</Link>
          <Link to="/features" className={cn(buttonVariants({ variant: "outline" }))}>Features</Link>
        </div>
      </div>
    </section>
  )
}
