import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import appCss from "../styles.css?url"

const themeInitScript = `(function(){try{var t=localStorage.getItem("saibot-theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark");}catch(e){}})();`

const siteTitle = "Tobias Törnros"
const siteDescription =
  "Father, CTO, and former hockey player in Stockholm. Founding engineer at QA.tech, building AI products and software factories."

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: siteTitle },
      { name: "description", content: siteDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://saibot.dev" },
      { property: "og:title", content: siteTitle },
      { property: "og:description", content: siteDescription },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:creator", content: "@tobiastornros" },
      { name: "twitter:title", content: siteTitle },
      { name: "twitter:description", content: siteDescription },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  notFoundComponent: () => (
    <main className="mx-auto max-w-[640px] px-6 py-28">
      <p className="font-mono text-xs text-muted-foreground">404</p>
      <p className="mt-3 text-sm text-muted-foreground">
        Nothing here.{" "}
        <a
          href="/"
          className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          Back home
        </a>
      </p>
    </main>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
