# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Environment

All npm/node commands must run inside the `portfolio` conda environment:

```bash
conda activate portfolio          # activate once per shell session
npm run dev                       # start dev server on :3000
npm run build                     # production build (must pass before any deploy)
```

Or per-command without activating: `conda run -n portfolio npm run dev`

No test runner is configured. Verify changes by running `npm run build` (TypeScript + compile check) and reviewing the running site at localhost:3000.

## Architecture

Single-page Next.js 16 App Router site. All sections live in `src/app/page.tsx` assembled in order; each section is a separate component in `src/components/sections/`.

**Data layer — single source of truth**: All copy (name, experience bullets, project descriptions, skills, education, achievements) lives in `src/data/content.ts`. Resume PDF at `public/resume.pdf` is the authoritative source of facts — do not invent metrics, employers, or dates.

**Rendering model**: Section components are React Server Components by default. The only Client Components (`"use client"`) are:
- `Hero` — animated tagline cycling
- `Navbar` — scroll state + mobile menu
- `AnimatedSection` — scroll-reveal via framer-motion
- `ThemeToggle` — localStorage + class toggle

**Dark mode**: Class-based (not media-query). `<html class="dark">` toggled by `ThemeToggle`. A FOUC-prevention inline script in `layout.tsx` reads `localStorage.theme` before hydration. `globals.css` declares `@custom-variant dark (&:where(.dark, .dark *))` — this is Tailwind v4 syntax for class-based dark mode.

## Tailwind v4 — no tailwind.config.ts

Tailwind v4 uses CSS-first configuration. All design tokens are CSS custom properties defined in `src/app/globals.css` under `:root` / `.dark` blocks and exposed to Tailwind via the `@theme inline` block. Use `var(--token-name)` directly in `className` strings (e.g. `bg-[var(--bg-surface)]`). Do not create `tailwind.config.ts` — it has no effect in v4.

Gradient utility classes (`gradient-primary`, `gradient-text-primary`, `gradient-shopzy`, `gradient-seek`, `gradient-aws`, `hero-glow`) are defined in `globals.css` and used as plain `className` strings.

## lucide-react 1.17.0 — removed social icons

`Github` and `Linkedin` were removed from lucide-react in this version. Use `GithubIcon` / `LinkedinIcon` from `@/components/ui/SocialIcons` instead. All other standard lucide icons work normally.

## Git conventions

See `.claude/commands/git-conventions.md` (invoke via `/git-conventions`).
- Branches: `feat/section-name`, `fix/issue-name`, `chore/task` (lowercase, hyphens, conventional-branch spec)
- Commits: `feat(section):`, `fix(component):`, `style(tokens):`, `chore:` (conventional-commits spec)
- **Never deploy to Vercel without explicit user approval of the local build first.**
