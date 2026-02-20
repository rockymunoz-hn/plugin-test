# CRM Dashboard UI Explorations

A side-by-side comparison of three CRM dashboard designs built with React + TypeScript + Vite. Each takes a different aesthetic direction while sharing the same data and functionality.

## Designs

- **`/crm`** — PulseCRM: Light, conventional SaaS. Blue accent, white cards, standard layout.
- **`/crm2`** — Nexus: Dark terminal/editorial aesthetic. JetBrains Mono, amber accents, Bloomberg-inspired density.
- **`/crm3`** — Grove: Warm Scandinavian minimalism. Fraunces serif, terracotta palette, cream surfaces.

Each dashboard includes a collapsible sidebar, stat cards, kanban pipeline, activity feed, and deals table — all populated with dummy data.

## Prompts

### v1 — PulseCRM (`/crm`)

Built with Claude Code (no plugin):

> let's create a page that looks like the dashboard/landing page for a CRM of some sort. flesh it all out even if you have to create fake/dummy data. Do NOT use the frontend-design plugin, but just do your best without it.

### v2 — Nexus (`/crm2`)

Built with Claude Code + [frontend-design plugin](https://github.com/anthropics/claude-plugins-official):

> now do the same thing on a new page (same dashboard), but use the frontend-design plugin

### v3 — Grove (`/crm3`)

Built with Claude Code + [frontend-design plugin](https://github.com/anthropics/claude-plugins-official):

> let's try a third design direction using the plugin. do your best and make it pleasant to use and production grade

## Getting Started

```bash
npm install
npm run dev
```

Dev server runs on [http://localhost:3001](http://localhost:3001).

## Tech Stack

React 19, TypeScript, Vite 7, React Router, plain CSS.
