import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { createBrowserRouter, matchRoutes, RouterProvider } from "react-router-dom"
import "./index.css"
import { routes } from "@/routes"

async function start() {
  // Load the current page before hydrating, so the first client render matches the prerendered HTML.
  for (const { route } of matchRoutes(routes, window.location) ?? []) {
    if (typeof route.lazy === "function") {
      Object.assign(route, await route.lazy(), { lazy: undefined })
    }
  }
  const app = (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes)} />
    </StrictMode>
  )
  const root = document.getElementById("root")!
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

void start()
