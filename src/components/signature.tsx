import type { CSSProperties, ReactNode } from "react"
import { Globe, LockKeyhole, Mail, Phone } from "lucide-react"
import type { Banner, Brand, Signature } from "@/data/signatures"
import { cn } from "cn"

export function BrandLogo({ brand, size = 30, tall = false, lineColor = "#5C6662" }: { brand: Brand; size?: number; tall?: boolean; lineColor?: string }) {
  const Icon = brand.icon
  return (
    <div className={cn("flex items-center gap-2", tall && "flex-col text-center")}>
      <span className="grid shrink-0" style={{ color: brand.color }}><Icon size={size} accent={brand.accent} /></span>
      <span className="leading-none" style={{ color: brand.color }}>
        <span className={cn("block whitespace-nowrap text-[15px] font-semibold tracking-tight", brand.serif && "font-heading text-[17px]")}>{brand.name}</span>
        <span className="mt-1 block whitespace-nowrap text-[10px]" style={{ color: lineColor }}>{brand.line}</span>
      </span>
    </div>
  )
}

function Social({ color, rail }: { color: string; rail?: boolean }) {
  const tile = "grid size-[22px] place-items-center rounded-[6px] text-white"
  return (
    <div className={cn("flex shrink-0 gap-1.5", rail && "flex-col")} aria-hidden="true">
      <span className={tile} style={{ background: color }}>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M2 8h4.4v14H2zM4.2 1.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9 8h4.2v1.9c.7-1.2 2.1-2.2 4.2-2.2 4 0 4.9 2.6 4.9 6.3v8h-4.4v-7.3c0-1.8-.3-3.2-2.1-3.2s-2.4 1.4-2.4 3.1V22H9z" /></svg>
      </span>
      <span className={tile} style={{ background: color }}>
        <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M14.2 10.2 22.4 1h-2.6l-6.9 7.7L7.5 1H1l8.6 12.2L1 23h2.6l7.2-8.2L16.5 23H23zM4.6 2.9h1.8l13 18.2h-1.8z" /></svg>
      </span>
      <span className={tile} style={{ background: color }}><Globe size={12} /></span>
    </div>
  )
}

export function CampaignBanner({ banner, color, accent, serif, eager }: { banner: Banner; color: string; accent: string; serif?: boolean; eager?: boolean }) {
  const right = banner.side === "right"
  const edge = right ? "polygon(14% 0,100% 0,100% 100%,0 100%)" : "polygon(0 0,100% 0,86% 100%,0 100%)"
  return (
    <div className="@container w-full">
      <div className="relative flex h-[30cqw] overflow-hidden rounded-[2.6cqw]" style={{ background: color }}>
        <div className={cn("absolute inset-y-0", banner.blend ? "w-[72%]" : "w-[50%]", right ? "right-0" : "left-0")} style={banner.blend ? undefined : { clipPath: edge }}>
          <img
            src={banner.photo}
            srcSet={`${banner.photo.replace(".webp", "-320.webp")} 320w, ${banner.photo} 640w`}
            sizes={banner.blend ? "(min-width: 640px) 340px, 62vw" : "(min-width: 640px) 240px, 45vw"}
            width={640}
            height={354}
            alt={banner.alt}
            loading={eager ? "eager" : "lazy"}
            className="size-full object-cover"
          />
          {banner.blend ? <div className="absolute inset-0" style={{ background: `linear-gradient(${right ? 90 : 270}deg, ${color} 0%, color-mix(in srgb, ${color} 82%, transparent) 30%, transparent 72%)` }} /> : null}
        </div>
        <div className={cn("relative z-10 flex w-[54%] flex-col items-start justify-center pr-[2cqw] pl-[4.5cqw] text-white", !right && "ml-auto w-[50%]")}>
          <strong className={cn("text-[4.5cqw] leading-[1.1] font-semibold tracking-tight text-balance", serif && "font-heading text-[5cqw] leading-[1.06]")}>{banner.title}</strong>
          <span className="mt-[1.1cqw] text-[2.7cqw] leading-tight text-balance">{banner.line}</span>
          <span className="mt-[2.1cqw] rounded-full px-[2.8cqw] py-[1cqw] text-[2.6cqw] font-semibold text-[#17191c]" style={{ background: accent }}>{banner.cta}</span>
        </div>
      </div>
    </div>
  )
}

function Contacts({ sig, inline, onDark }: { sig: Signature; inline?: boolean; onDark?: boolean }) {
  const rows = [[Mail, sig.email], [Phone, sig.phone], [Globe, sig.website]] as const
  return (
    <div className={cn("text-[12px] leading-none", onDark ? "text-white" : "text-[#3E4A45]", inline ? "flex flex-wrap gap-x-4 gap-y-2" : "space-y-1.5")}>
      {rows.map(([Icon, text]) => (
        <span key={text} className="flex items-center gap-1.5 whitespace-nowrap">
          <Icon size={13} strokeWidth={2.2} color={onDark ? sig.brand.accent : sig.brand.color} className="shrink-0" aria-hidden="true" />
          {text}
        </span>
      ))}
    </div>
  )
}

export function SignatureView({ sig, compact = false, eager = false }: { sig: Signature; compact?: boolean; eager?: boolean }) {
  const { brand } = sig
  const block = sig.layout === "block" && !compact
  const tall = sig.layout === "portrait" && !compact
  const photo = sig.photo ? (
    <img
      src={sig.photo}
      srcSet={`${sig.photo.replace(".webp", "-120.webp")} 120w, ${sig.photo} 240w`}
      sizes={compact ? "60px" : block ? "148px" : "112px"}
      alt={`Portrait of ${sig.person}`}
      width={240}
      height={240}
      loading={eager ? "eager" : "lazy"}
      className={cn("shrink-0 object-cover", block ? "w-[84px] self-stretch sm:w-[148px]" : tall ? "h-[112px] w-[88px] rounded-[16px] sm:h-[134px] sm:w-[112px]" : cn(sig.square ? "rounded-[14px]" : "rounded-full", compact ? "size-[60px]" : "size-[72px] sm:size-[104px]"))}
    />
  ) : null
  const identity = (
    <div>
      <p className={cn("leading-tight font-semibold tracking-tight", compact ? "text-[16px]" : "text-[20px] sm:text-[22px]", brand.serif && "font-heading")} style={{ color: block ? "#fff" : brand.color }}>{sig.person}</p>
      <p className={cn("mt-1 text-[12.5px] leading-snug", block ? "text-white/90" : "text-[#3E4A45]")}>{sig.title}</p>
    </div>
  )

  return (
    <div className="w-full max-w-[500px] text-left" style={{ "--brand": brand.color } as CSSProperties}>
      {sig.layout === "stack" ? (
        <>
          <div className="flex items-center justify-between gap-4 border-b pb-3" style={{ borderColor: brand.color }}>
            {identity}
            {photo}
          </div>
          <div className="pt-3"><Contacts sig={sig} inline={!compact} /></div>
        </>
      ) : compact ? (
        <>
          <div className="flex items-center gap-3">{photo}{identity}</div>
          <div className="mt-3 border-t pt-3" style={{ borderColor: brand.color }}><Contacts sig={sig} /></div>
        </>
      ) : block ? (
        <div className="flex h-[140px] overflow-hidden rounded-[14px] sm:h-[148px]" style={{ background: brand.color }}>
          {photo}
          <div className="flex min-w-0 flex-1 flex-col justify-center px-3 sm:px-6">
            {identity}
            <span className="mt-2.5 mb-3 block h-[3px] w-full rounded-full" style={{ background: brand.accent }} />
            <Contacts sig={sig} onDark />
          </div>
        </div>
      ) : tall ? (
        <div className="flex items-center gap-4 sm:gap-6">
          {photo}
          <div className="min-w-0 flex-1">
            {identity}
            <span className="mt-2.5 mb-3 block h-[3px] w-full rounded-full" style={{ background: brand.accent }} />
            <Contacts sig={sig} />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 sm:gap-5">
          {sig.layout === "logo" ? <div className="w-[92px] shrink-0 sm:w-[112px]"><BrandLogo brand={brand} size={50} tall /></div> : photo}
          <div className="border-l-2 pl-3 sm:pl-4" style={{ borderColor: brand.accent }}>
            {identity}
            <div className="mt-2.5"><Contacts sig={sig} /></div>
          </div>
          {sig.layout === "rail" ? <div className="ml-auto hidden sm:block"><Social color={brand.color} rail /></div> : null}
        </div>
      )}
      <div className="mt-4 flex items-center justify-between gap-3">
        {sig.layout === "logo" && !compact ? <span /> : <BrandLogo brand={brand} size={compact ? 28 : 36} />}
        {sig.button && compact ? null : sig.button ? <span className="rounded-full px-4 py-2 text-[12px] font-semibold text-white" style={{ background: brand.color }}>{sig.button}</span> : sig.layout === "rail" && !compact ? <><span className="hidden h-px flex-1 sm:block" style={{ background: brand.accent }} aria-hidden="true" /><div className="sm:hidden"><Social color={brand.color} /></div></> : <Social color={brand.color} />}
      </div>
      {sig.button && compact ? <span className="mt-3 block rounded-full py-2 text-center text-[12px] font-semibold text-white" style={{ background: brand.color }}>{sig.button}</span> : null}
      {sig.banner ? <div className="mt-4"><CampaignBanner banner={sig.banner} color={brand.color} accent={brand.accent} serif={brand.serif} eager={eager} /></div> : null}
      {sig.legal ? <p className="mt-3 text-[11px] leading-relaxed text-[#5C6662]">{sig.legal}</p> : null}
    </div>
  )
}

export function EmailFrame({ app = "Outlook", to, subject, body, children, className }: { app?: "Outlook" | "Gmail"; to: string; subject: string; body: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_24px_60px_-20px_rgba(23,25,28,0.22)]", className)}>
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5" style={{ background: app === "Gmail" ? "#F2F6FC" : "#F4F4F6" }}>
        <span className="text-xs font-medium text-ink">New message</span>
        <span className="text-xs text-slate">{app}</span>
      </div>
      <div className="px-5 text-[13px]">
        <p className="border-b border-border py-2.5 text-slate">To <span className="ml-2 rounded-full bg-mist px-2 py-0.5 text-ink">{to}</span></p>
        <p className="border-b border-border py-2.5 font-medium text-ink">{subject}</p>
      </div>
      <div className="px-5 pt-4 pb-5">
        <div className="space-y-2 pb-5 text-[13.5px] leading-6 text-[#33373d]">{body}</div>
        {children}
      </div>
    </div>
  )
}

export function PhoneFrame({ subject, body, children, className }: { subject: string; body: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[36px] border-[7px] border-ink bg-white shadow-[0_24px_50px_-14px_rgba(23,25,28,0.4)]", className)}>
      <div className="flex justify-center bg-white pt-2"><span className="h-[5px] w-14 rounded-full bg-ink" /></div>
      <div className="px-4 pt-3 pb-5">
        <p className="text-[15px] leading-snug font-semibold text-ink">{subject}</p>
        <p className="my-3 text-[12.5px] leading-5 text-[#33373d]">{body}</p>
        {children}
      </div>
    </div>
  )
}

export function LockedChip({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F2EC] px-3 py-1 text-xs font-medium text-[#0B3D2E]"><LockKeyhole size={12} aria-hidden="true" />{children}</span>
}
