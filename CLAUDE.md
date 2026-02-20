# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Vite dev server (port 3001)
- `npm run build` — TypeScript check + Vite production build
- `npm run lint` — ESLint across all .ts/.tsx files
- `npm run preview` — Preview production build locally

## Tech Stack

React 19 + TypeScript + Vite 7. Styling is plain CSS (no framework). ESLint v9 flat config with typescript-eslint, react-hooks, and react-refresh plugins.

## Architecture

Minimal single-page React app. Entry point is `src/main.tsx` → `src/App.tsx`. Global styles in `src/index.css`, component styles in `src/App.css`. Supports light/dark mode via `prefers-color-scheme`.

## TypeScript

Strict mode enabled. `noUnusedLocals` and `noUnusedParameters` are on — the build will fail on unused variables.
