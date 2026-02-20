# CRM Dashboard UI Explorations

A side-by-side comparison of three CRM dashboard designs built with React + TypeScript + Vite. Each takes a different aesthetic direction while sharing the same data and functionality.

## Designs

- **`/crm`** — PulseCRM: Light, conventional SaaS. Blue accent, white cards, standard layout.
- **`/crm2`** — Nexus: Dark terminal/editorial aesthetic. JetBrains Mono, amber accents, Bloomberg-inspired density.
- **`/crm3`** — Grove: Warm Scandinavian minimalism. Fraunces serif, terracotta palette, cream surfaces.

Each dashboard includes a collapsible sidebar, stat cards, kanban pipeline, activity feed, and deals table — all populated with dummy data.

## v1 — PulseCRM (`/crm`)

Built with Claude Code (no plugin).

![PulseCRM Dashboard](screenshots/crm-v1.png)

Standard light SaaS look. Blue accent, white cards, emoji nav icons. Functional and familiar but looks like every other dashboard template. The 2x2 stat grid wastes vertical space compared to the other layouts.

**Prompt:**

> let's create a page that looks like the dashboard/landing page for a CRM of some sort. flesh it all out even if you have to create fake/dummy data. Do NOT use the frontend-design plugin, but just do your best without it.

---

## v2 — Nexus (`/crm2`)

Built with Claude Code + [frontend-design plugin](https://github.com/anthropics/claude-plugins-official).

![Nexus Dashboard](screenshots/crm-v2.png)

Dark terminal/editorial aesthetic. JetBrains Mono throughout, amber/gold on black, unicode stage markers (○ ◐ ◑ ◕ ●), probability bars on deal cards, keyboard-shortcut-style nav indicators. Strong personality — Bloomberg Terminal meets high-end magazine. The density and dark theme can feel fatiguing for all-day CRM use.

**Prompt:**

> now do the same thing on a new page (same dashboard), but use the frontend-design plugin

---

## v3 — Grove (`/crm3`)

Built with Claude Code + [frontend-design plugin](https://github.com/anthropics/claude-plugins-official).

![Grove Dashboard](screenshots/crm-v3.png)

Warm Scandinavian minimalism. Fraunces serif for headings paired with Outfit for body text. Cream/off-white surfaces with terracotta as the primary accent, supported by sage, slate, ochre, and plum secondaries. The most production-ready of the three — legible, warm, well-spaced, and the typography pairing gives it real identity without trying too hard. Deal cards lift on hover, stat cards have distinct icons, and the pipeline is the cleanest with colored dots, counts, and totals all visible at a glance.

**Prompt:**

> let's try a third design direction using the plugin. do your best and make it pleasant to use and production grade

## Getting Started

```bash
npm install
npm run dev
```

Dev server runs on [http://localhost:3001](http://localhost:3001).

## Tech Stack

React 19, TypeScript, Vite 7, React Router, plain CSS.
