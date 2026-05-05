# saibot.dev

Personal site for Tobias Törnros.

Built as a small TanStack Start app in a pnpm/Turbo monorepo. The site is a clean personal index with links, short bio copy, and simple generated landing pages for owned domains.

## Stack

- TanStack Start / TanStack Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn-style shared UI components
- pnpm workspaces + Turbo

## Requirements

- Node.js `>=20`
- pnpm `9.15.9`

## Setup

```bash
pnpm install
pnpm dev
```

The web app runs on `http://localhost:3000`.

## Useful Commands

```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
```

For only the web app:

```bash
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web lint
pnpm --filter web typecheck
```

## Project Structure

```txt
apps/web                 TanStack Start app
apps/web/src/content.ts  Profile, links, and domain page content
apps/web/src/routes      File-based routes
packages/ui             Shared UI components and global styles
```

Main routes:

- `/` personal landing page
- `/$slug` generated domain landing pages

## Editing Content

Most site copy lives in:

```txt
apps/web/src/content.ts
```

Add a new domain page by adding an entry to `domainPages`:

```ts
{
  slug: "example-com",
  domain: "example.com",
  title: "example.com",
  description: "Short description.",
  status: "parked",
  notes: ["A short note."],
}
```

That creates a page at:

```txt
/example-com
```

## UI Components

Shared components live in:

```txt
packages/ui/src/components
```

Import them like this:

```tsx
import { Button } from "@workspace/ui/components/button"
```

To add more shadcn components, run from the repo root:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

Components are placed in `packages/ui/src/components`.
