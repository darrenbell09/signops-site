import { ArrowRight, Check, Image, LayoutTemplate, Link2, Mail, MousePointerClick, Phone, Scale, ShieldCheck, Type, UserRound } from "lucide-react"
import { BrandLogo, CampaignBanner, EmailFrame, LockedChip, SignatureView } from "@/components/signature"
import { BRANDS, CAMPAIGNS, COMPARE, DESIGNER, DETAILS_PHOTO, HIRING, NEW_HIRE, OUTLOOK, SALES, TEAM } from "@/data/signatures"
import { cn } from "cn"

const panel = "rounded-[28px] p-5 sm:p-8"
const sheet = "rounded-[20px] border border-border bg-white shadow-[0_20px_50px_-24px_rgba(23,25,28,0.25)]"

export function BeforeAfter() {
  const messy = "rounded-[16px] border border-border bg-white px-4 py-4"
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr]">
      <div className={cn(panel, "bg-mist")}>
        <p className="text-sm font-medium text-ink">Before</p>
        <div className="mt-4 space-y-3">
          <div className={messy}><p className="text-[22px] leading-none text-[#7A2BD0] italic" style={{ fontFamily: "'Brush Script MT', 'Comic Sans MS', cursive" }}>Jack T.</p><p className="mt-2 text-xs text-[#7A2BD0]">Fieldstone :) call me anytime!!</p></div>
          <div className={messy} style={{ fontFamily: "'Times New Roman', serif" }}><p className="text-lg font-bold text-[#C21818]">EMILY ZHAO, PMP</p><p className="text-sm text-[#1a3fd6] underline">www.old-fieldstone-site.example</p><p className="text-sm">Fax: 555 013 0000</p></div>
          <div className={messy}><p className="text-sm text-ink">Arjun</p><p className="mt-1 text-sm text-slate">Sent from my phone</p></div>
          <div className={messy} style={{ fontFamily: "'Courier New', monospace" }}><p className="text-sm">P. Lang -- Fieldstone Ptnrs</p><p className="mt-1 text-xs">“Be the change...”</p></div>
        </div>
      </div>
      <div className={cn(panel, "bg-[#DCE6F1]")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">After</p>
          <LockedChip>Same look for everyone</LockedChip>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TEAM.map((member) => (
            <div key={member.person} className="rounded-[16px] bg-white px-4 py-4">
              <div className="flex items-center gap-3">
                <img src={member.photo} srcSet={`${member.photo.replace(".webp", "-120.webp")} 120w, ${member.photo} 240w`} sizes="56px" alt={`Portrait of ${member.person}`} width={240} height={240} loading="lazy" className="size-14 rounded-full object-cover" />
                <div className="border-l-2 pl-3" style={{ borderColor: BRANDS.fieldstone.accent }}>
                  <p className="font-heading text-[17px] leading-tight font-semibold" style={{ color: BRANDS.fieldstone.color }}>{member.person}</p>
                  <p className="mt-0.5 text-xs text-[#3E4A45]">{member.title}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <BrandLogo brand={BRANDS.fieldstone} size={26} />
                <span className="text-[11px] text-slate">fieldstone.example</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CampaignStack() {
  return (
    <div className={cn(panel, "space-y-4 bg-[#F3E9F1]")}>
      {CAMPAIGNS.map((item) => <CampaignBanner key={item.banner.title} {...item} />)}
    </div>
  )
}

export function SalesVisual() {
  return (
    <div className={cn(panel, "bg-[#DCE6F1]")}>
      <div className={cn(sheet, "p-6")}>
        <p className="mb-5 text-sm leading-6 text-[#33373d]">Happy to walk your team through the options. Pick any time that suits you.</p>
        <SignatureView sig={SALES} />
      </div>
    </div>
  )
}

export function HiringVisual() {
  return (
    <div className={cn(panel, "bg-[#F6EBD6]")}>
      <div className={cn(sheet, "p-6")}>
        <p className="text-sm leading-6 text-[#33373d]">Thanks for your order. Everything ships on Monday.</p>
        <p className="mt-4 font-heading text-[18px] font-semibold" style={{ color: HIRING.color }}>Rosa Delgado</p>
        <p className="mt-0.5 mb-4 text-xs text-[#3E4A45]">Customer Care, Fieldstone Partners</p>
        <CampaignBanner {...HIRING} />
      </div>
    </div>
  )
}

export function LegalVisual() {
  return (
    <div className={cn(panel, "bg-[#EFE3DF]")}>
      <div className={cn(sheet, "p-6")}>
        <p className="text-sm leading-6 text-[#33373d]">Please find the signed agreement attached.</p>
        <p className="mt-4 font-heading text-[18px] font-semibold text-[#5C2430]">Victoria Ames</p>
        <p className="mt-0.5 text-xs text-[#3E4A45]">Associate, Meridian Law</p>
        <div className="mt-5 rounded-[16px] border border-[#D9BDB6] bg-[#FBF5F3] p-4">
          <p className="flex items-center gap-2 text-xs font-medium text-[#5C2430]"><Scale size={14} aria-hidden="true" />Your approved wording</p>
          <p className="mt-2 text-xs leading-5 text-[#4b4240]">This email is confidential and meant only for the person it is addressed to. Meridian Law is a registered partnership.</p>
        </div>
      </div>
    </div>
  )
}

export function LegalVersions() {
  return (
    <div className={cn(panel, "bg-[#EFE3DF]")}>
      <div className={cn(sheet, "divide-y divide-border px-6")}>
        {[
          ["Current wording", "Confidentiality and company registration", true],
          ["Previous wording", "Kept on record", false],
          ["First wording", "Kept on record", false],
        ].map(([title, copy, live]) => (
          <div key={String(title)} className="flex items-center justify-between gap-4 py-5">
            <div><p className={cn("text-sm font-medium", live ? "text-ink" : "text-slate")}>{title}</p><p className="mt-1 text-xs text-slate">{copy}</p></div>
            {live ? <span className="rounded-full bg-[#5C2430] px-3 py-1 text-xs text-white">In use</span> : <span className="text-xs text-slate">Replaced</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

const BLOCKS = [[Image, "Logo"], [UserRound, "Photo"], [Type, "Name and title"], [Phone, "Contact details"], [Link2, "Social links"], [MousePointerClick, "Button"], [LayoutTemplate, "Banner"], [Scale, "Legal text"]] as const

export function DesignerVisual() {
  return (
    <div className={cn(sheet, "overflow-hidden")} role="group" aria-label="Simplified view of the SignOps designer">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="text-sm font-medium text-ink">Company signature</p>
        <LockedChip>Locked for employees</LockedChip>
      </div>
      <div className="grid sm:grid-cols-[150px_1fr]">
        <div className="hidden border-r border-border bg-fog p-3 sm:block">
          <p className="px-2 pb-2 text-xs text-slate">Add to your design</p>
          {BLOCKS.map(([Icon, label]) => (
            <div key={label} className="flex items-center gap-2 rounded-[12px] px-2 py-2 text-xs text-ink"><Icon size={14} className="text-slate" aria-hidden="true" />{label}</div>
          ))}
        </div>
        <div className="bg-[#E4EEF0] p-4 sm:p-6">
          <div className="rounded-[16px] bg-white p-4 sm:p-5"><SignatureView sig={DESIGNER} eager /></div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate">
            Brand colors
            {[DESIGNER.brand.color, DESIGNER.brand.accent, "#3E4A45"].map((color) => <span key={color} className="size-5 rounded-full ring-2 ring-white" style={{ background: color }} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

export function BrandControlVisual() {
  return (
    <div className={cn(panel, "bg-[#E4EEF0]")}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6">
          <p className="mb-5 text-xs text-slate">On a light screen</p>
          <BrandLogo brand={BRANDS.greywind} size={44} />
          <p className="mt-5 text-lg font-semibold text-[#14505C]">Isla Grant</p>
          <p className="text-xs text-[#3E4A45]">Regional Manager</p>
          <p className="mt-4 text-xs text-[#3E4A45]">+1 555 014 0165</p>
        </div>
        <div className="rounded-[20px] bg-[#1B1F22] p-6">
          <p className="mb-5 text-xs text-[#B9BFC4]">On a dark screen</p>
          <BrandLogo brand={{ ...BRANDS.greywind, color: "#8FD0DB", accent: "#F0B562" }} size={44} lineColor="#B9BFC4" />
          <p className="mt-5 text-lg font-semibold text-[#8FD0DB]">Isla Grant</p>
          <p className="text-xs text-[#D5DADD]">Regional Manager</p>
          <p className="mt-4 text-xs text-[#D5DADD]">+1 555 014 0165</p>
        </div>
      </div>
    </div>
  )
}

export function DetailsVisual() {
  const rows = [["Name", "Laura Bennett"], ["Job title", "Head of Design"], ["Phone", "+1 555 013 0126"], ["Office", "Portland"]]
  return (
    <div className={cn(panel, "bg-[#F6EBD6]")}>
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <div className={cn(sheet, "p-5")}>
          <p className="text-xs text-slate">Your company records</p>
          <dl className="mt-3 space-y-3">{rows.map(([k, v]) => <div key={k}><dt className="text-[11px] text-slate">{k}</dt><dd className="text-sm text-ink">{v}</dd></div>)}</dl>
        </div>
        <ArrowRight className="mx-auto rotate-90 text-sienna sm:rotate-0" aria-hidden="true" />
        <div className={cn(sheet, "p-5")}>
          <p className="text-xs text-slate">Laura’s signature</p>
          <img src={DETAILS_PHOTO} srcSet={`${DETAILS_PHOTO.replace(".webp", "-120.webp")} 120w, ${DETAILS_PHOTO} 240w`} sizes="64px" alt="Portrait of Laura Bennett" width={240} height={240} loading="lazy" className="mt-3 size-16 rounded-full" />
          <p className="mt-3 font-heading text-lg leading-tight font-semibold text-[#1F3A5F]">Laura Bennett</p>
          <p className="text-xs text-[#3E4A45]">Head of Design</p>
          <p className="mt-2 text-xs text-[#3E4A45]">+1 555 013 0126</p>
          <p className="text-xs text-[#3E4A45]">Portland</p>
          <div className="mt-4 border-t border-border pt-4"><BrandLogo brand={BRANDS.fieldstone} size={26} /></div>
        </div>
      </div>
    </div>
  )
}

export function TeamsVisual() {
  const brand = BRANDS.brightHarbor
  return (
    <div className={cn(panel, "space-y-3 bg-[#DDEBE3]")}>
      {[
        ["Sales", "Theo Grant", "Sales Manager", "Book a call"],
        ["Support", "Priya Nair", "Support Lead", "Visit the help center"],
        ["Leadership", "Simone Hart", "Chief Operating Officer", ""],
      ].map(([team, name, title, button]) => (
        <div key={team} className={cn(sheet, "grid grid-cols-[1fr_auto] items-center gap-3 p-5")}>
          <div>
            <p className="text-[11px] text-slate">{team}</p>
            <p className="mt-1 text-[17px] font-semibold tracking-tight" style={{ color: brand.color }}>{name}</p>
            <p className="text-xs text-[#3E4A45]">{title}</p>
          </div>
          {button ? <span className="rounded-full px-3.5 py-2 text-xs font-semibold text-white" style={{ background: brand.color }}>{button}</span> : <BrandLogo brand={brand} size={28} />}
        </div>
      ))}
    </div>
  )
}

export function MultiBrandVisual() {
  return (
    <div className={cn(panel, "grid gap-4 bg-mist sm:grid-cols-2")}>
      {[[BRANDS.greywind, "Callum Reid", "Operations Director", "greywind.example"], [BRANDS.greywindHomes, "Tess Morgan", "Home Energy Advisor", "greywindhomes.example"]].map(([brand, name, title, site]) => {
        const b = brand as typeof BRANDS.greywind
        return (
          <div key={b.name} className={cn(sheet, "overflow-hidden")}>
            <div className="h-2" style={{ background: b.color }} />
            <div className="p-6">
              <BrandLogo brand={b} size={40} />
              <p className="mt-6 text-lg font-semibold tracking-tight" style={{ color: b.color }}>{name as string}</p>
              <p className="text-xs text-[#3E4A45]">{title as string}</p>
              <p className="mt-3 text-xs" style={{ color: b.color }}>{site as string}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function ApprovalVisual() {
  return (
    <div className={cn(panel, "bg-[#E6EAF6]")}>
      <div className={cn(sheet, "p-6")}>
        <p className="font-heading text-xl text-ink">Ready for your approval</p>
        <p className="mt-1 text-xs text-slate">Spring signature, 3 people</p>
        <div className="mt-4 divide-y divide-border border-y border-border">
          {[["Theo Grant", "New banner"], ["Priya Nair", "New job title"], ["Simone Hart", "New phone number"]].map(([name, change]) => (
            <div key={name} className="flex items-center justify-between py-3 text-sm"><span className="text-ink">{name}</span><span className="flex items-center gap-2 text-xs text-slate">{change}<Check size={15} className="text-[#0B3D2E]" aria-hidden="true" /></span></div>
          ))}
        </div>
        <span className="mt-5 block rounded-full bg-ink py-3 text-center text-sm text-white">Update 3 signatures</span>
      </div>
    </div>
  )
}

export function OutlookVisual() {
  return (
    <div className={cn(panel, "bg-[#DCE6F1]")}>
      <EmailFrame to="Marcus Bell" subject="Next steps" body={<p>Hi Marcus, <span className="inline-block h-4 w-px translate-y-0.5 bg-ink" /></p>}>
        <SignatureView sig={OUTLOOK} />
      </EmailFrame>
    </div>
  )
}

export function CompareVisual() {
  const points = ["Your brand, locked in", "Details that match your records", "Legal wording you approved", "No per-person software fee"]
  return (
    <div className={cn(panel, "bg-[#DDEBE3]")}>
      <div className={cn(sheet, "p-6")}><SignatureView sig={COMPARE} eager /></div>
      <ul className="mt-5 grid gap-3 text-sm text-[#0B3D2E] sm:grid-cols-2">
        {points.map((point) => <li key={point} className="flex items-center gap-2"><Check size={16} className="shrink-0" aria-hidden="true" />{point}</li>)}
      </ul>
    </div>
  )
}

export function CostVisual() {
  const data = [10, 50, 100, 200].map((people) => ({ people, cost: people * 0.9 * 12 }))
  return (
    <div className={cn(sheet, "p-6 sm:p-8")}>
      <p className="text-sm font-medium text-ink">Yearly software fee as your team grows</p>
      <div className="mt-6 grid h-[230px] grid-cols-4 items-end gap-3 border-b border-border" role="img" aria-label="Bar chart. Exclaimer, at its lowest published price: 108 dollars for 10 people, 540 for 50, 1,080 for 100 and 2,160 for 200. SignOps: 0 dollars at every size.">
        {data.map(({ people, cost }) => (
          <div key={people} className="flex h-full items-end justify-center gap-1.5">
            <div className="flex w-1/2 flex-col items-center justify-end"><span className="mb-1 text-xs text-slate">${cost.toLocaleString("en-US")}</span><span className="w-full rounded-t-lg bg-[#D8D5CE]" style={{ height: (cost / 2160) * 190 }} /></div>
            <div className="flex w-1/3 flex-col items-center justify-end"><span className="mb-1 text-xs font-semibold text-[#0B3D2E]">$0</span><span className="h-1 w-full rounded-t bg-[#0B3D2E]" /></div>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-4 gap-3 text-center text-xs text-slate">{data.map(({ people }) => <span key={people}>{people} people</span>)}</div>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate"><span className="flex items-center gap-2"><i className="size-3 rounded bg-[#D8D5CE]" />Exclaimer, lowest published price</span><span className="flex items-center gap-2"><i className="size-3 rounded bg-[#0B3D2E]" />SignOps</span></div>
      <p className="mt-3 text-xs text-slate">Software fees only. Running costs for SignOps are separate.</p>
    </div>
  )
}

export function StartVisual() {
  return (
    <div className={cn(panel, "bg-[#E4EEF0]")}>
      <p className="font-heading text-2xl text-[#14505C]">Anna’s first day</p>
      <p className="mt-1 text-sm text-[#2f4a50]">Her first email already looks like yours.</p>
      <div className={cn(sheet, "mt-5 p-6")}>
        <p className="mb-5 text-sm leading-6 text-[#33373d]">Hello! I’m Anna, your new point of contact. I’m looking forward to working with you.</p>
        <SignatureView sig={NEW_HIRE} eager />
      </div>
    </div>
  )
}

export function LaunchList() {
  return (
    <div className={cn(panel, "bg-[#F6EBD6]")}>
      <div className={cn(sheet, "p-6")}>
        <p className="font-heading text-2xl text-ink">What to have ready</p>
        <ul className="mt-5 space-y-4">
          {["Your logo and brand colors", "The details you want everyone to show", "Any legal wording your business needs", "One banner for something worth promoting", "Five colleagues to try it first"].map((item) => (
            <li key={item} className="flex gap-3 text-sm text-ink"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#0B3D2E] text-white"><Check size={12} aria-hidden="true" /></span>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function MailPathVisual() {
  return (
    <div className={cn(panel, "bg-[#DDEBE3]")}>
      <div className="grid gap-3">
        {[[UserRound, "Your employee", "Writes an email as usual"], [Mail, "Your own email account", "Microsoft 365 or Google Workspace"], [UserRound, "Your customer", "Receives it directly from you"]].map(([Icon, title, copy], index) => {
          const I = Icon as typeof Mail
          return (
            <div key={String(title)}>
              {index ? <div className="mx-auto mb-3 h-6 w-px bg-[#0B3D2E]" /> : null}
              <div className={cn(sheet, "flex items-center gap-4 p-5")}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#0B3D2E] text-white"><I size={19} aria-hidden="true" /></span>
                <div><p className="text-sm font-medium text-ink">{title as string}</p><p className="text-xs text-slate">{copy as string}</p></div>
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-[#0B3D2E]"><ShieldCheck size={17} aria-hidden="true" />No stop at SignOps along the way</p>
    </div>
  )
}

export function HistoryVisual() {
  return (
    <div className={cn(panel, "bg-mist")}>
      <div className={cn(sheet, "px-6 py-2")}>
        {[["Legal wording updated", "Simone Hart", "Today"], ["Sales signature approved", "Theo Grant", "Yesterday"], ["New logo added", "Simone Hart", "Monday"]].map(([what, who, when]) => (
          <div key={what} className="flex items-center justify-between gap-3 border-b border-border py-4 last:border-0"><div><p className="text-sm font-medium text-ink">{what}</p><p className="mt-0.5 text-xs text-slate">{who}</p></div><span className="text-xs text-slate">{when}</span></div>
        ))}
      </div>
    </div>
  )
}

const GalleryRow = ({ brand, name, title, className }: { brand: (typeof BRANDS)[keyof typeof BRANDS]; name: string; title: string; className?: string }) => (
  <div className={cn(sheet, "flex w-[88%] items-center gap-5 p-6", className)}>
    <BrandLogo brand={brand} size={42} tall />
    <div className="border-l-2 pl-5" style={{ borderColor: brand.accent }}>
      <p className={cn("text-xl font-semibold tracking-tight", "serif" in brand && "font-heading")} style={{ color: brand.color }}>{name}</p>
      <p className="mt-0.5 text-sm text-[#3E4A45]">{title}</p>
    </div>
  </div>
)

export function GalleryHeroVisual() {
  return (
    <div className={cn(panel, "bg-peach")}>
      <GalleryRow brand={BRANDS.brightHarbor} name="Oliver Dean" title="Charter Manager" />
      <GalleryRow brand={BRANDS.fieldstone} name="Miriam Katz" title="Chief Executive" className="relative -mt-3 ml-auto" />
      <GalleryRow brand={BRANDS.greywindHomes} name="Leo Santos" title="Home Energy Lead" className="relative -mt-3" />
    </div>
  )
}
