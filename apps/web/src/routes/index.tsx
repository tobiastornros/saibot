import { createFileRoute } from "@tanstack/react-router"
import {
  RiGithubLine,
  RiLinkedinBoxLine,
  RiTwitterXLine,
} from "@remixicon/react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"

import { profile } from "../content"

export const Route = createFileRoute("/")({ component: App })

const linkIcons = {
  GitHub: RiGithubLine,
  LinkedIn: RiLinkedinBoxLine,
  X: RiTwitterXLine,
} as const

function getLinkIcon(label: string) {
  if (label === "GitHub" || label === "LinkedIn" || label === "X") {
    return linkIcons[label]
  }

  return RiGithubLine
}

function App() {
  return (
    <main className="bg-background min-h-svh">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-10 sm:px-8 sm:py-20">
        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-muted-foreground mb-2 text-xs tracking-[0.28em] uppercase">
                {profile.name}
              </p>
              <h1 className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
                Everything is a system.
              </h1>
            </div>
            <p className="text-muted-foreground text-sm leading-7 sm:text-base">
              {profile.intro}
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.status.map((status) => (
                <Badge key={status} variant="outline">
                  {status}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <SectionTitle>Links</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {profile.links.map((link) => {
              const Icon = getLinkIcon(link.label)

              return (
                <Button key={link.href} asChild variant="outline" size="sm">
                  <a href={link.href} rel="noreferrer" target="_blank">
                    <Icon className="size-4" />
                    {link.label === "X" ? "Twitter/X" : link.label}
                  </a>
                </Button>
              )
            })}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <SectionTitle>About</SectionTitle>
          <ul className="text-muted-foreground space-y-2 text-sm leading-7">
            {profile.bullets.map((bullet) => (
              <li key={bullet}>- {bullet}</li>
            ))}
          </ul>
        </section>

        <footer className="text-muted-foreground border-t pt-4 text-xs">
          Nice to meet you
        </footer>
      </div>
    </main>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-heading text-sm font-medium">{children}</h2>
}
