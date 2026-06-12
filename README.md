# Soundhar Krishnamoorthy — Portfolio Site

Personal portfolio for **Soundhar Krishnamoorthy**, an AI Engineer and Software Engineer based in Australia. Built with Next.js 15 App Router, TypeScript strict, Tailwind CSS v4, and Framer Motion.

Live URL: _pending Vercel deploy (requires owner approval — see [deploy gate](#deployment))_

---

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router, React 19, Turbopack) |
| Language | TypeScript strict |
| Styling | Tailwind CSS v4 (CSS-first, no `tailwind.config.ts`) |
| Animation | Framer Motion v12 |
| Icons | lucide-react 1.17.0 + custom `SocialIcons.tsx` |
| Hosting | Vercel free tier |

---

## Getting Started

This project requires the **`portfolio` conda environment** for Node tooling:

```bash
conda activate portfolio
npm run dev        # dev server on :3000
npm run build      # production build — must pass before any deploy
```

Or without activating: `conda run -n portfolio npm run dev`

---

## Project Structure

```
src/
  app/
    globals.css      # Tailwind v4 @theme tokens + dark mode variants
    layout.tsx       # Root layout + FOUC-prevention script
    page.tsx         # Single-page assembly (section order lives here)
  components/
    layout/          # Navbar
    sections/        # Hero, About, Experience, Projects, Skills, Education, Achievements, Contact
    ui/              # Badge, ProjectCard, SocialIcons, Typewriter, AnimatedSection
  data/
    content.ts       # Single source of truth for all copy — edit here, not in components
  lib/
    utils.ts
public/
  resume.pdf         # Authoritative resume — facts on site must match this PDF
```

**Content changes**: edit `src/data/content.ts` only. Components are layout/animation, not content holders.

**Design tokens**: defined in `src/app/globals.css` under `:root` / `.dark`. Use `var(--token-name)` in className strings.

---

## Key Conventions

- **Dark mode**: class-based (`<html class="dark">`). Toggled by `ThemeToggle`. FOUC prevented by inline script in `layout.tsx`.
- **Tailwind v4**: no `tailwind.config.ts`. All tokens in `globals.css` under `@theme inline`.
- **Social icons**: `Github` / `Linkedin` removed from lucide-react 1.17.0 — import from `@/components/ui/SocialIcons` instead.
- **Resume PDF** (`public/resume.pdf`) is the authoritative source of truth for dates, employers, and metrics. Do not invent facts.

See full AI coding guide in `CLAUDE.md`. Git and branch conventions in `.claude/commands/git-conventions.md`.

---

## Git & Branch Conventions

Conventional Commits + Conventional Branch spec. Quick reference:

```
# Branches
feat/section-name
fix/issue-name
chore/task-name

# Commits
feat(hero): add typewriter animation
fix(navbar): correct scroll-spy offset
style(tokens): adjust dark-mode surface color
docs: update README
```

Full spec: `.claude/commands/git-conventions.md`

---

## Deployment

**Never deploy to Vercel without explicit approval from Soundhar after reviewing the local build.**

```bash
npm run build   # must pass with zero errors
# → share screenshot of localhost:3000 with owner
# → owner approves → then deploy
```
