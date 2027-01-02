import { SignatureHtml } from "@/components/signature-card"
import { HERO_SIGNATURE } from "@/data/signatures"

export function HeroStage() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] pb-8 pt-2 lg:max-w-none lg:pb-16 lg:pt-6">
      <figure className="overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_18px_50px_rgba(23,25,28,0.08)]">
        <div className="flex items-center gap-2 border-b border-border bg-mist px-3 py-2">
          <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
          <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
          <span className="size-2.5 rounded-full bg-[#d9d6cf]" />
          <span className="ml-2 truncate text-xs text-slate">SignOps designer · blocks, canvas, and properties</span>
        </div>
        <img
          src="/assets/designer-hero.webp"
          width={1600}
          height={1000}
          alt="SignOps designer with the block panel, Bright Harbor signature canvas, and property panel"
          className="block h-auto w-full"
        />
      </figure>

      <div className="relative z-10 -mt-10 ml-0 w-full max-w-[520px] sm:-mt-16 lg:absolute lg:bottom-10 lg:left-[-8px] lg:mt-0 lg:w-[470px]">
        <div className="overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_22px_50px_rgba(23,25,28,0.16)]">
          <div className="flex items-center gap-2 border-b border-border bg-mist px-3 py-2">
            <span className="size-2 rounded-full bg-[#d9d6cf]" />
            <span className="size-2 rounded-full bg-[#d9d6cf]" />
            <span className="size-2 rounded-full bg-[#d9d6cf]" />
            <span className="ml-1 text-xs text-slate">Outlook · New message</span>
          </div>
          <div className="px-4 py-3">
            <p className="text-sm font-medium text-ink">Notes from today</p>
            <p className="mt-2 text-sm leading-6 text-slate">Thanks for the time today. I’ll send the notes after standup.</p>
            <div className="mt-3 overflow-x-auto" data-hero-signature>
              <SignatureHtml sig={HERO_SIGNATURE} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-4 hidden w-[200px] sm:block lg:absolute lg:-bottom-6 lg:right-[-28px] lg:mt-0">
        <div className="overflow-hidden rounded-[28px] border-[6px] border-ink bg-white shadow-[0_18px_40px_rgba(23,25,28,0.18)]">
          <div className="bg-ink px-3 py-1.5 text-center text-[10px] tracking-wide text-white">Mobile mail</div>
          <div className="max-h-[280px] overflow-hidden px-2 py-2">
            <SignatureHtml sig={HERO_SIGNATURE} compact />
          </div>
        </div>
      </div>

      <div className="relative z-30 mt-3 grid gap-2 sm:grid-cols-3 lg:absolute lg:right-2 lg:top-16 lg:mt-0 lg:w-[200px] lg:grid-cols-1">
        <div className="rounded-2xl border border-border bg-white px-3 py-2 shadow-[0_10px_24px_rgba(23,25,28,0.08)]">
          <p className="text-[11px] text-slate">Directory sync</p>
          <p className="text-sm font-medium text-ink">1,240 people filled</p>
        </div>
        <div className="rounded-2xl border border-border bg-white px-3 py-2 shadow-[0_10px_24px_rgba(23,25,28,0.08)]">
          <p className="text-[11px] text-slate">Campaign banner</p>
          <p className="text-sm font-medium text-ink">Q1 briefing · static</p>
        </div>
        <div className="rounded-2xl border border-border bg-white px-3 py-2 shadow-[0_10px_24px_rgba(23,25,28,0.08)]">
          <p className="text-[11px] text-slate">Legal notice</p>
          <p className="text-sm font-medium text-ink">Version 4 · published</p>
        </div>
      </div>
    </div>
  )
}
