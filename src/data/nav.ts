export const PAGES = [
  { href: "/", label: "Home", group: "Product" },
  { href: "/features", label: "Features", group: "Product" },
  { href: "/signatures", label: "Signature gallery", group: "Product" },
  { href: "/compare", label: "SignOps vs Exclaimer", group: "Product" },
  { href: "/cost", label: "Cost", group: "Evaluate" },
  { href: "/getting-started", label: "Get started", group: "Evaluate" },
  { href: "/security", label: "Security and hosting", group: "Evaluate" },
] as const

export const EXTERNAL = [
  { href: "https://github.com/darrenbell09/signops", label: "SignOps on GitHub" },
  { href: "https://signops-designer-demo.vercel.app", label: "Open the designer demo" },
  { href: "https://github.com/darrenbell09/signops/blob/main/docs/getting-started.md", label: "Setup docs" },
] as const
