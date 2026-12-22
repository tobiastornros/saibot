export interface WorkItem {
  period: string
  name: string
  role: string
  note: string
  href?: string
}

export interface Capability {
  title: string
  description: string
}

export interface SocialLink {
  label: string
  href: string
}

export const profile = {
  name: "Tobias Törnros",
  domain: "saibot.dev",
  location: "Stockholm",
  email: "hi@saibot.dev",
  subtitle: "Father, CTO, former hockey player. Based in Stockholm.",

  about: [
    "I'm Tobias. I live in Stockholm with my family, build software, and spend way too much time testing new AI tools.",
    "Right now I'm a founding engineer at QA.tech, building AI agents that test web apps so devs don't have to. On the side I advise founders, do board work, and tinker with software factories and small ideas. Before tech I played ice hockey. I still like small teams, moving fast, and making things people actually use.",
  ],

  done: [
    {
      period: "Now",
      name: "QA.tech",
      role: "Founding Engineer",
      note: "Building autonomous AI testing for web apps.",
      href: "https://qa.tech",
    },
    {
      period: "Ongoing",
      name: "Tobias Törnros AB",
      role: "Advisory & Board",
      note: "Tech advisory, AI workflows, software factories, and board work.",
    },
    {
      period: "2023",
      name: "TV4",
      role: "Technical Lead / Team Lead",
      note: "Led a team building microservices for a new Nordic streaming platform powering TV4 Play in Sweden and MTV Katsomo in Finland.",
    },
    {
      period: "2017–22",
      name: "Vinden",
      role: "Co-founder & CTO",
      note: "Built the tech from day one through acquisition.",
    },
    {
      period: "2016–18",
      name: "Bonava",
      role: "Developer",
      note: "Built Bonava's digital product ahead of its IPO, launched across 6+ countries.",
    },
    {
      period: "Earlier",
      name: "Consulting",
      role: "Developer",
      note: "Engineering work for NCC, Knowit, and the Swedish Parliament.",
    },
  ] satisfies WorkItem[],

  canDo: [
    {
      title: "Software factories",
      description:
        "Set up coding agents, automated QA, and workflows so a small team can ship like a big one.",
    },
    {
      title: "AI products",
      description:
        "Build real AI features and agents that actually work in production, not just in a demo.",
    },
    {
      title: "Idea to product",
      description:
        "Take something from scratch to a live product without making a mess of the codebase.",
    },
    {
      title: "CTO & sparring",
      description:
        "Second opinion on architecture, hiring, stack, or figuring out what to build next.",
    },
  ] satisfies Capability[],

  socials: [
    { label: "GitHub", href: "https://github.com/tobiastornros" },
    { label: "X", href: "https://x.com/tobiastornros" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tobiastornros" },
  ] satisfies SocialLink[],
}
