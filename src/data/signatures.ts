import type { ComponentType } from "react"
import {
  BrightHarborMark,
  FieldstoneMark,
  GreywindMark,
  GreywindHomesMark,
  LarkspurMark,
  SwiftlaneMark,
  NorthlineMark,
  HarborPineMark,
  MeridianMark,
  AtlasMark,
  OakRiverMark,
  BrightlineMark,
  CedarMark,
  SolaceMark,
  NorthwindMark,
  type MarkProps,
} from "@/components/brand-marks"

export type Brand = {
  name: string
  line: string
  color: string
  accent: string
  icon: ComponentType<MarkProps>
  serif?: boolean
}

export type Banner = {
  photo: string
  alt: string
  title: string
  line: string
  cta: string
  side?: "left" | "right"
  /** Photo melts into the brand color instead of meeting it at an edge. */
  blend?: boolean
}

export type Signature = {
  id: string
  tag: string
  brand: Brand
  person: string
  title: string
  email: string
  phone: string
  website: string
  layout: "side" | "logo" | "stack" | "rail" | "portrait" | "block"
  photo?: string
  square?: boolean
  banner?: Banner
  button?: string
  legal?: string
  note: string
}

const person = (id: string) => `/assets/people/${id}.webp`
const scene = (id: string) => `/assets/scenes/${id}.webp`

export const BRANDS = {
  brightHarbor: { name: "Bright Harbor", line: "Coastal Travel", color: "#0C3F4A", accent: "#F0A860", icon: BrightHarborMark },
  fieldstone: { name: "Fieldstone", line: "Partners", color: "#1F3A5F", accent: "#E3B15F", icon: FieldstoneMark, serif: true },
  greywind: { name: "Greywind", line: "Energy", color: "#14505C", accent: "#F0B562", icon: GreywindMark },
  greywindHomes: { name: "Greywind Homes", line: "Solar and heating", color: "#8A3B1E", accent: "#F3C58B", icon: GreywindHomesMark },
} satisfies Record<string, Brand>

export const TEAM = [
  { person: "Claire Donnelly", title: "Managing Partner", photo: person("claire-donnelly") },
  { person: "Arjun Mehta", title: "Client Director", photo: person("arjun-mehta") },
  { person: "Denise Walker", title: "Head of People", photo: person("denise-walker") },
  { person: "Jack Turner", title: "Account Manager", photo: person("jack-turner") },
  { person: "Emily Zhao", title: "Project Lead", photo: person("emily-zhao") },
  { person: "Peter Lang", title: "Senior Advisor", photo: person("peter-lang") },
]

export const CAMPAIGNS: { color: string; accent: string; banner: Banner }[] = [
  { color: "#3A1F3D", accent: "#F2A65A", banner: { photo: scene("audience"), alt: "Audience watching a talk in a dark theater", title: "Join us at Forward 2027", line: "One day. Twelve speakers. June 4.", cta: "Save your seat", side: "right" } },
  { color: "#5B4636", accent: "#F1D9B8", banner: { photo: scene("stoneware"), alt: "Rows of handmade clay bowls", title: "The stoneware collection", line: "New this spring, made in small batches", cta: "Shop the launch" } },
  { color: "#1D2B2A", accent: "#E3B15F", banner: { photo: scene("latte"), alt: "Barista pouring a latte", blend: true, title: "Coffee’s on us this Friday", line: "Visit our new Market Street café", cta: "Find us", side: "right" } },
]

export const HIRING = {
  color: "#1F3A5F", accent: "#E3B15F",
  banner: { photo: scene("team-laughing"), alt: "Colleagues laughing around a laptop", title: "We’re hiring. Come and join us.", line: "Open roles in sales, design and support", cta: "See open roles", side: "right" } as Banner,
}

export const SALES: Signature = {
  id: "sales", tag: "", brand: BRANDS.fieldstone, layout: "side", person: "Camila Reyes", title: "Senior Account Executive",
  email: "camila@fieldstone.example", phone: "+1 555 013 0110", website: "fieldstone.example", photo: person("camila-reyes"), button: "Book a meeting", note: "",
}

export const TEASERS: Signature[] = [
  {
    id: "larkspur", tag: "", layout: "portrait", square: true, person: "Helen Voss", title: "Founding Architect",
    brand: { name: "Larkspur", line: "Architects", color: "#3D3A35", accent: "#E7C9A5", icon: LarkspurMark, serif: true },
    email: "helen@larkspur.example", phone: "+1 555 017 0121", website: "larkspur.example", photo: person("helen-voss"),
    banner: { photo: scene("kitchen"), alt: "Restored dining room with dark wood and warm light", blend: true, title: "Inside the Mill House", line: "A look at our latest restoration", cta: "Take the tour" }, note: "",
  },
  {
    id: "swift", tag: "", layout: "logo", person: "Omar Haddad", title: "Customer Operations Lead",
    brand: { name: "Swiftlane", line: "Local delivery", color: "#1B3FA0", accent: "#FFD166", icon: SwiftlaneMark },
    email: "omar@swiftlane.example", phone: "+1 555 018 0163", website: "swiftlane.example",
    banner: { photo: scene("van"), alt: "White delivery van outside a warehouse", title: "Now delivering on Sundays", line: "Seven days a week, across the city", cta: "Check your area", side: "right" }, note: "",
  },
]

export const DESIGNER: Signature = {
  id: "designer", tag: "", brand: BRANDS.greywind, layout: "rail", person: "Marco Silva", title: "Commercial Director",
  email: "marco@greywind.example", phone: "+1 555 014 0177", website: "greywind.example", photo: person("marco-silva"),
  banner: { photo: scene("wind-turbine"), alt: "Wind turbine on green hills at sunset", blend: true, title: "Power your business with wind", line: "Fixed prices for the next three years", cta: "Get a quote", side: "right" }, note: "",
}

export const OUTLOOK: Signature = {
  id: "outlook", tag: "", brand: BRANDS.fieldstone, layout: "logo", person: "Jordan Ellis", title: "Partnerships Manager",
  email: "jordan@fieldstone.example", phone: "+1 555 013 0158", website: "fieldstone.example",
  banner: { photo: scene("handshake"), alt: "Two business partners shaking hands", title: "Ten years of partnership", line: "Meet the clients who grew with us", cta: "Read the stories" }, note: "",
}

export const COMPARE: Signature = {
  id: "compare", tag: "", brand: BRANDS.brightHarbor, layout: "side", person: "Simon Price", title: "Founder and CEO",
  email: "simon@brightharbor.example", phone: "+1 555 010 0100", website: "brightharbor.example", photo: person("simon-price"), button: "See our story",
  legal: "This email is confidential and intended only for the person it was sent to.", note: "",
}

export const NEW_HIRE: Signature = {
  id: "new-hire", tag: "", brand: BRANDS.greywind, layout: "side", person: "Anna Lindqvist", title: "Customer Success Manager",
  email: "anna@greywind.example", phone: "+1 555 014 0192", website: "greywind.example", photo: person("anna-lindqvist"), button: "Talk to my team", note: "",
}

export const DETAILS_PHOTO = person("laura-bennett")

export const SIGNATURES: Signature[] = [
  {
    id: "northline", tag: "services", layout: "rail", person: "Maya Collins", title: "Head of Strategy",
    brand: { name: "Northline", line: "Advisory", color: "#0F3D5C", accent: "#F2C14E", icon: NorthlineMark },
    email: "maya@northline.example", phone: "+1 555 014 0120", website: "northline.example", photo: person("maya-collins"),
    banner: { photo: scene("city-dusk"), alt: "City skyline at dusk", title: "The 2027 market outlook", line: "What growing companies should plan for", cta: "Read the report", side: "right" },
    note: "Puts a friendly face beside your latest thinking.",
  },
  {
    id: "harbor", tag: "travel", layout: "portrait", square: true, person: "James Okonkwo", title: "Guest Experience Director",
    brand: { name: "Harbor & Pine", line: "Lodges", color: "#1B4D3E", accent: "#E6C88F", icon: HarborPineMark, serif: true },
    email: "james@harborpine.example", phone: "+1 555 019 0144", website: "harborpine.example", photo: person("james-okonkwo"),
    banner: { photo: scene("mountain-lake"), alt: "Mountain lake at sunrise, ringed by pine trees", blend: true, title: "Wake up to this", line: "Spring stays from our lakeside lodges", cta: "Plan a stay" },
    note: "Lets the destination do the selling.",
  },
  {
    id: "meridian", tag: "legal", layout: "stack", person: "Eleanor Marsh", title: "Senior Partner",
    brand: { name: "Meridian", line: "Law", color: "#5C2430", accent: "#E5C59E", icon: MeridianMark, serif: true },
    email: "eleanor@meridian.example", phone: "+1 555 017 0188", website: "meridian.example", photo: person("eleanor-marsh"),
    banner: { photo: scene("justice-scales"), alt: "Brass scales of justice on a desk", title: "New rules for employers", line: "A plain-English guide from our team", cta: "Get the guide", side: "right" },
    legal: "This email may contain privileged information. If it reached you by mistake, please tell us and delete it.",
    note: "Authoritative, with the firm’s legal wording built in.",
  },
  {
    id: "atlas", tag: "construction", layout: "block", person: "Mark Sullivan", title: "Project Director",
    brand: { name: "Atlas", line: "Construction", color: "#1C3054", accent: "#F4A13B", icon: AtlasMark },
    email: "mark@atlasbuild.example", phone: "+1 555 013 0174", website: "atlasbuild.example", photo: person("mark-sullivan"),
    banner: { photo: scene("site-engineers"), alt: "Two engineers in safety helmets reading plans on site", title: "Safe sites. On schedule.", line: "See the projects we finished this year", cta: "View projects", side: "right" },
    note: "Shows off finished work with every quote.",
  },
  {
    id: "oak", tag: "finance", layout: "stack", person: "Robert Hale", title: "Managing Director",
    brand: { name: "Oak & River", line: "Capital", color: "#1C2A26", accent: "#D9B36C", icon: OakRiverMark, serif: true },
    email: "robert@oakriver.example", phone: "+1 555 016 0102", website: "oakriver.example", photo: person("robert-hale"),
    banner: { photo: scene("glass-office"), alt: "Modern glass office building", blend: true, title: "We’ve moved", line: "Visit us at our new Riverside office", cta: "Get directions" },
    note: "Understated, and everyone hears the news.",
  },
  {
    id: "brightline", tag: "education", layout: "block", person: "Amal Yusuf", title: "Admissions Director",
    brand: { name: "Brightline", line: "College", color: "#1F4E79", accent: "#FFC857", icon: BrightlineMark },
    email: "amal@brightline.example", phone: "+1 555 012 0130", website: "brightline.example", photo: person("amal-yusuf"),
    banner: { photo: scene("campus"), alt: "Students sitting on a college lawn", title: "Open day, May 8", line: "Meet the teachers and tour the campus", cta: "Reserve a place", side: "right" },
    note: "Every reply becomes an invitation.",
  },
  {
    id: "cedar", tag: "retail", layout: "portrait", square: true, person: "Sofia Marin", title: "Brand Director",
    brand: { name: "Cedar & Co", line: "Knitwear", color: "#7A2E26", accent: "#F4D6B0", icon: CedarMark, serif: true },
    email: "sofia@cedar.example", phone: "+1 555 018 0194", website: "cedar.example", photo: person("sofia-marin"),
    banner: { photo: scene("knitwear"), alt: "Soft sweaters in pale colors on a rail", blend: true, title: "The winter edit", line: "Quiet colors, soft as ever", cta: "Shop the range" },
    note: "A new collection in every conversation.",
  },
  {
    id: "solace", tag: "health", layout: "side", person: "Grace Lin", title: "Practice Director",
    brand: { name: "Solace", line: "Clinics", color: "#0F5C56", accent: "#F6C6A4", icon: SolaceMark },
    email: "grace@solace.example", phone: "+1 555 011 0182", website: "solace.example", photo: person("grace-lin"),
    banner: { photo: scene("clinic"), alt: "Doctor talking with a patient", title: "Now open evenings", line: "Appointments until 8pm, Monday to Thursday", cta: "Book a visit", side: "right" },
    note: "Warm, clear and easy to act on.",
  },
  {
    id: "northwind", tag: "logistics", layout: "rail", person: "Daniel Yoon", title: "Head of Freight",
    brand: { name: "Northwind", line: "Logistics", color: "#243044", accent: "#8EC5F0", icon: NorthwindMark },
    email: "daniel@northwind.example", phone: "+1 555 015 0171", website: "northwind.example", photo: person("daniel-yoon"),
    banner: { photo: scene("container-ship"), alt: "Container ship in port", blend: true, title: "A faster route to Europe", line: "New weekly sailings from April", cta: "See schedules" },
    note: "Turns service updates into sales openings.",
  },
]

export const FILTERS = [
  { id: "all", label: "All industries" },
  { id: "services", label: "Consulting" },
  { id: "travel", label: "Travel" },
  { id: "legal", label: "Legal" },
  { id: "construction", label: "Construction" },
  { id: "finance", label: "Finance" },
  { id: "education", label: "Education" },
  { id: "retail", label: "Retail" },
  { id: "health", label: "Healthcare" },
  { id: "logistics", label: "Logistics" },
] as const
