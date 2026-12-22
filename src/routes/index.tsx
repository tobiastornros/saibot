import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/data/profile"

export const Route = createFileRoute("/")({ component: Home })

function Home() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <main className="mx-auto w-full max-w-[640px] px-6 py-16 sm:py-28">
      {/* Header */}
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-[-0.02em] text-foreground">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-0.5">
          <span className="font-mono text-xs text-muted-foreground/70">
            {profile.domain}
          </span>
          <ThemeToggle />
        </div>
      </header>

      {/* About */}
      <section aria-label="About" className="mt-12 space-y-4">
        {profile.about.map((paragraph, index) => (
          <p
            key={index}
            className="text-[15.5px] leading-[1.72] text-foreground/90"
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Experience */}
      <section aria-labelledby="heading-done" className="mt-16">
        <h2
          id="heading-done"
          className="text-xs font-medium text-muted-foreground"
        >
          Experience
        </h2>
        <div className="mt-5 divide-y divide-border/70">
          {profile.done.map((item) => {
            const title = (
              <span className="font-medium text-foreground">{item.name}</span>
            )
            return (
              <div key={item.name} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-baseline gap-0.5 underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        {title}
                        <ArrowUpRight className="size-3 shrink-0 self-center text-muted-foreground transition-transform duration-150 group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-foreground" />
                      </a>
                    ) : (
                      title
                    )}
                    <span className="text-sm text-muted-foreground">
                      {item.role}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground/80 tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="heading-can-do" className="mt-16">
        <h2
          id="heading-can-do"
          className="text-xs font-medium text-muted-foreground"
        >
          What I can do
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
          {profile.canDo.map((cap) => (
            <div key={cap.title}>
              <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={copyEmail}
            className="cursor-pointer text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            title="Copy email address"
          >
            {copied ? "Copied" : profile.email}
          </button>

          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>

        <span className="text-xs text-muted-foreground/70">
          {profile.location}
        </span>
      </footer>
    </main>
  )
}
