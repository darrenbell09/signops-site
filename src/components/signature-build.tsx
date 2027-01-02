import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { Check, Globe, Mail, MapPin, Pause, Phone, Play } from "lucide-react"
import { EmailFrame } from "@/components/signature"
import { BrightHarborMark } from "@/components/brand-marks"
import { BRANDS } from "@/data/signatures"
import { cn } from "cn"

const INK = BRANDS.brightHarbor.color
const AMBER = BRANDS.brightHarbor.accent
const BUILD_MS = 6200
const HOLD_MS = 6500
const CLEAR_MS = 500

/** Seconds into the build at which each block lands. */
const AT = { photo: 0.5, name: 1.15, logo: 1.85, contact: 2.5, social: 3.45, banner: 4.1 }

const at = (seconds: number, extra?: Record<string, string>) => ({ "--at": `${seconds}s`, ...extra }) as CSSProperties

function Slot({ time, tilt = "0deg", radius = "12px", className, children }: { time: number; tilt?: string; radius?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("build-slot", className)} style={at(time, { "--tilt": tilt, "--slot-radius": radius })}>
      <div className="build-block">{children}</div>
    </div>
  )
}

const CONTACTS = [
  [Phone, "+1 555 010 0142"],
  [Mail, "julia@brightharbor.example"],
  [Globe, "brightharbor.example"],
  [MapPin, "12 Quayside, Portland"],
] as const

const SOCIALS = [
  "M2 8h4.4v14H2zM4.200 1.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM9 8h4.200v1.900c.7-1.200 2.100-2.200 4.200-2.200 4 0 4.900 2.600 4.900 6.300v8h-4.400v-7.300c0-1.800-.3-3.200-2.100-3.200s-2.400 1.400-2.400 3.100V22H9z",
  "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.200a2.800 2.800 0 1 1 0 5.600 2.800 2.800 0 0 1 0-5.600zM7 1.500h10A5.500 5.500 0 0 1 22.500 7v10a5.500 5.500 0 0 1-5.500 5.500H7A5.500 5.500 0 0 1 1.500 17V7A5.500 5.500 0 0 1 7 1.500zm0 2.200A3.300 3.300 0 0 0 3.700 7v10A3.300 3.300 0 0 0 7 20.300h10a3.300 3.300 0 0 0 3.300-3.300V7A3.300 3.300 0 0 0 17 3.700zm11.100.9a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600z",
  "M13.800 23V13.100h3.300l.5-3.900h-3.800V6.800c0-1.100.3-1.900 1.900-1.900h2V1.500c-.4 0-1.600-.2-3-.2-2.900 0-4.900 1.800-4.900 5.100v2.800H6.500v3.900h3.300V23z",
]

const STEPS = [["Photo", AT.photo], ["Name", AT.name], ["Logo", AT.logo], ["Contact", AT.contact + 0.3], ["Social", AT.social + 0.2], ["Banner", AT.banner + 0.4]] as const

function FinishedSignature() {
  return (
    <div className="build-canvas @container text-left">
      <div className="flex items-center gap-4 @md:gap-6">
        <Slot time={AT.photo} tilt="-4deg" radius="23px" className="shrink-0">
          <img
            src="/assets/people/julia-tan-400.webp"
            srcSet="/assets/people/julia-tan-200.webp 200w, /assets/people/julia-tan-400.webp 400w"
            sizes="(min-width: 640px) 140px, 96px"
            width={400}
            height={480}
            alt="Portrait of Julia Tan"
            className="h-auto w-[96px] rounded-[18px] @md:w-[140px]"
          />
        </Slot>
        <div className="min-w-0 flex-1">
          <Slot time={AT.name} tilt="1.5deg">
            <p className="font-heading text-[25px] leading-none font-semibold @md:text-[31px]" style={{ color: INK }}>Julia Tan</p>
            <p className="mt-1.5 text-[12.5px] leading-tight text-[#4A5A5E] @md:text-[14px]">Head of Partnerships</p>
          </Slot>
          <span className="build-rule mt-3 block h-[3px] w-full rounded-full" style={{ ...at(AT.name + 0.45), background: AMBER }} aria-hidden="true" />
          <ul className="mt-3 grid gap-y-1.5 @md:mt-4 @md:gap-y-2">
            {CONTACTS.map(([Icon, text], index) => (
              <li key={text}>
                <Slot time={AT.contact + index * 0.16} radius="10px" className="build-slot-tight w-fit">
                  <span className="flex items-center gap-2 text-[12px] leading-none whitespace-nowrap text-[#2F4045] @md:text-[13px]">
                    <span className="grid size-[20px] shrink-0 place-items-center rounded-full @md:size-[22px]" style={{ background: "#E3EEF0", color: INK }}><Icon size={11} strokeWidth={2.3} aria-hidden="true" /></span>
                    {text}
                  </span>
                </Slot>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DCE5E7] pt-4">
        <Slot time={AT.logo} tilt="2deg">
          <div className="flex items-center gap-2.5" style={{ color: INK }}>
            <BrightHarborMark size={40} />
            <span className="leading-none">
              <span className="block font-heading text-[19px] font-semibold tracking-tight whitespace-nowrap">Bright Harbor</span>
              <span className="mt-1 block text-[11px] text-[#4A5A5E]">Coastal Travel</span>
            </span>
          </div>
        </Slot>
        <div className="flex gap-1.5" aria-hidden="true">
          {SOCIALS.map((path, index) => (
            <span key={path} className="build-pop grid size-[28px] place-items-center rounded-full text-white" style={{ ...at(AT.social + index * 0.13), background: INK }}>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d={path} /></svg>
            </span>
          ))}
        </div>
      </div>

      <div className="build-slot mt-4" style={at(AT.banner, { "--slot-radius": "19px" })}>
        <div className="overflow-hidden rounded-[14px]">
          <div className="build-slide relative flex h-[35cqw] max-h-[172px] items-center overflow-hidden rounded-[14px] bg-[#052a33]" style={at(AT.banner)}>
            <div className="absolute inset-y-0 right-0 w-[70%] overflow-hidden">
              <img
                src="/assets/scenes/yacht-840.webp"
                srcSet="/assets/scenes/yacht-420.webp 420w, /assets/scenes/yacht-840.webp 840w"
                sizes="(min-width: 640px) 380px, 65vw"
                width={840}
                height={411}
                alt="White sailing yacht on deep blue water, seen from above"
                className="build-settle size-full object-cover"
                style={at(AT.banner)}
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#052a33_0%,rgba(5,42,51,0.72)_26%,rgba(5,42,51,0)_62%)]" />
            </div>
            <div className="relative flex flex-col items-start pl-[5cqw] text-white">
              <strong className="build-rise font-heading text-[clamp(17px,5.400cqw,28px)] leading-[1.06] font-semibold tracking-tight" style={at(AT.banner + 0.4)}>Summer sailings<br />are open</strong>
              <span className="build-rise mt-[1.3cqw] text-[clamp(10.5px,2.500cqw,13px)] leading-tight text-white/90" style={at(AT.banner + 0.52)}>Book by March 31</span>
              <span className="build-pop mt-[2.2cqw] rounded-full px-[1.1em] py-[0.5em] text-[clamp(10.5px,2.500cqw,13px)] leading-tight font-semibold text-[#17191c]" style={{ ...at(AT.banner + 0.75), background: AMBER }}>See the dates</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SignatureBuild() {
  const root = useRef<HTMLDivElement>(null)
  const [cycle, setCycle] = useState<"play" | "clear">("play")
  const [visible, setVisible] = useState(true)
  const [stopped, setStopped] = useState(false)

  useEffect(() => {
    const node = root.current
    if (!node) return
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    watcher.observe(node)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    if (stopped || !visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setTimeout(() => setCycle(cycle === "play" ? "clear" : "play"), cycle === "play" ? BUILD_MS + HOLD_MS : CLEAR_MS)
    return () => window.clearTimeout(timer)
  }, [cycle, stopped, visible])

  const phase = stopped || !visible ? "done" : cycle

  return (
    <div ref={root} className="build relative mx-auto w-full max-w-[600px]" data-phase={phase} data-hero-signature>
      <div className="absolute -inset-x-2 top-10 -bottom-4 rounded-[36px] bg-peach sm:-inset-x-5" aria-hidden="true" />
      <div className="relative">
        <EmailFrame to="Hannah Cole" subject="Lovely to meet you today" body={<p>Hi Hannah, it was great to hear your plans for the summer. I’ll send our proposal tomorrow.</p>}>
          <FinishedSignature />
        </EmailFrame>
        <div className="mt-4 flex items-center justify-between gap-3 px-1">
          <ol className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium sm:gap-x-4" aria-label="What goes into the signature">
            {STEPS.map(([label, time]) => (
              <li key={label} className="build-step flex items-center gap-1" style={at(time + 0.3)}>
                <Check size={13} strokeWidth={2.6} className="build-pop" style={at(time + 0.3)} aria-hidden="true" />{label}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setStopped(!stopped)}
            aria-label={stopped ? "Play the signature animation" : "Pause the signature animation"}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-fog focus-visible:ring-2 focus-visible:ring-ink motion-reduce:hidden"
          >
            {stopped ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  )
}
