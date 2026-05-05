export type SocialLink = {
  label: string
  href: string
}

export type DomainStatus = "parked" | "building" | "active"

export type DomainPage = {
  slug: string
  domain: string
  title: string
  description: string
  status: DomainStatus
  notes: ReadonlyArray<string>
}

export const profile = {
  name: "Tobias Törnros",
  handle: "saibot.dev",
  intro:
    "I build software products and small tools, mostly around systems, automation, and making complex things easier to work with.",
  status: ["Stockholm", "founder", "founding engineer", "systems"] as const,
  bullets: [
    "Founding Engineer at QA.tech, building agents for quality assurance.",
    "Founder building tools for forestry investors, EV owners, and Tesla nerds.",
    "Former CTO/co-founder at Vinden and technical lead consultant at TV4.",
  ] as const,
  links: [
    { label: "GitHub", href: "https://github.com/tobiastornros" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tobiastornros" },
    { label: "X", href: "https://x.com/tobiastornros" },
  ] satisfies Array<SocialLink>,
} as const

export const domainPages = [
  {
    slug: "fsd-fyi",
    domain: "fsd.fyi",
    title: "fsd.fyi",
    description:
      "A focused placeholder for an idea that wants to become useful before it becomes loud.",
    status: "building",
    notes: [
      "Parked here while the shape is still forming.",
      "Short, useful, and deliberately under-designed for now.",
    ],
  },
  {
    slug: "context-tax",
    domain: "context.tax",
    title: "context.tax",
    description:
      "A future home for thinking about the hidden cost of context in software, teams, and tools.",
    status: "parked",
    notes: [
      "The name is reserved; the thesis is being assembled.",
      "Expect notes, experiments, or a tiny product surface later.",
    ],
  },
] satisfies Array<DomainPage>

export function getDomainPage(slug: string) {
  return domainPages.find((page) => page.slug === slug || page.domain === slug)
}
