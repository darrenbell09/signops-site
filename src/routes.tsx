import type { RouteObject } from "react-router-dom"
import { Layout } from "@/layout"

// Route-level `lazy` holds a navigation until the page has loaded, so the saved
// scroll position is applied to the full-height page, not to a placeholder.
export const routes: RouteObject[] = [
  {
    Component: Layout,
    children: [
      { path: "/", lazy: async () => ({ Component: (await import("@/pages/Home")).HomePage }) },
      { path: "/features", lazy: async () => ({ Component: (await import("@/pages/Features")).FeaturesPage }) },
      { path: "/signatures", lazy: async () => ({ Component: (await import("@/pages/Signatures")).SignaturesPage }) },
      { path: "/compare", lazy: async () => ({ Component: (await import("@/pages/Compare")).ComparePage }) },
      { path: "/cost", lazy: async () => ({ Component: (await import("@/pages/Cost")).CostPage }) },
      { path: "/getting-started", lazy: async () => ({ Component: (await import("@/pages/GettingStarted")).GettingStartedPage }) },
      { path: "/security", lazy: async () => ({ Component: (await import("@/pages/Security")).SecurityPage }) },
      { path: "*", lazy: async () => ({ Component: (await import("@/pages/NotFound")).NotFoundPage }) },
    ],
  },
]
