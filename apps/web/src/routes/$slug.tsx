import { Link, createFileRoute } from "@tanstack/react-router"
import { RiArrowLeftLine } from "@remixicon/react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"

import { getDomainPage } from "../content"

export const Route = createFileRoute("/$slug")({ component: DomainRoute })

function DomainRoute() {
  const { slug } = Route.useParams()
  const page = getDomainPage(slug)

  if (!page) {
    return <MissingDomain slug={slug} />
  }

  return (
    <main className="bg-background min-h-svh">
      <div className="mx-auto flex min-h-svh w-full max-w-xl flex-col px-5 py-8 sm:px-8 sm:py-14">
        <header className="flex items-center gap-4 text-xs">
          <Button asChild variant="ghost" size="xs">
            <Link to="/">
              <RiArrowLeftLine className="size-4" />
              Home
            </Link>
          </Button>
        </header>

        <section className="flex flex-1 flex-col justify-center py-12">
          <div>
            <h1 className="font-heading text-4xl leading-none font-medium tracking-tight sm:text-6xl">
              {page.title}
            </h1>
          </div>
        </section>
      </div>
    </main>
  )
}

function MissingDomain({ slug }: { slug: string }) {
  return (
    <main className="bg-background grid min-h-svh place-items-center px-5">
      <div className="flex w-full max-w-md flex-col gap-4">
        <Badge variant="outline" className="w-fit">
          unknown slug
        </Badge>
        <div>
          <h1 className="font-heading text-2xl font-medium">Nothing for /{slug}</h1>
          <p className="text-muted-foreground mt-2 text-sm leading-7">
            No domain page has been added for this slug yet.
          </p>
        </div>
        <div>
          <Button asChild variant="outline" size="sm">
            <Link to="/">
              <RiArrowLeftLine className="size-4" />
              Back home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
