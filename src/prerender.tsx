import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom"
import { routes } from "@/routes"
import { SITE_URL } from "@/data/site"

export { headTags, PAGES, robots, sitemap } from "@/data/site"

export async function render(path: string) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(SITE_URL + path))
  if (context instanceof Response) throw new Error(`Unexpected redirect for ${path}`)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />
    </StrictMode>,
  )
}
