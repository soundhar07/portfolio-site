# Portfolio Website — Full Build Prompt

Use this prompt with any capable AI coding model (Claude, GPT-4o, Gemini, etc.) to build or iterate on this portfolio site.

---

## Project Overview

Build a single-page personal portfolio website for **Soundhar Krishnamoorthy**, an AI Engineer and Software Engineer actively job searching in Australia. The site must feel like an AI engineer built it — not a generic template. Dark mode default, bold typography, purposeful gradients, subtle motion, fully accessible (WCAG 2.1 AA), fast on Vercel free tier.

---

## Tech Stack (non-negotiable)

- **Next.js 16** (App Router, React 19, Turbopack) — installed version may differ from training data; always read `node_modules/next/dist/docs/` before writing any Next.js-specific code
- **TypeScript** strict mode
- **Tailwind CSS v4** — CSS-first config via `@theme inline` in `globals.css`; NO `tailwind.config.ts`
- **Framer Motion v12** — animations + `useReducedMotion` for accessibility
- **lucide-react 1.17.0** — NOTE: `Github` and `Linkedin` icons are removed; use custom SVGs in `src/components/ui/SocialIcons.tsx`
- **Vercel** free tier deployment (after local approval)
- **Conda environment**: `conda activate portfolio` before all `npm`/`node` commands

---

## Design System

### Dark mode
- Default: always dark (unless user explicitly stored `'light'` in `localStorage`)
- Toggle via `<html class="dark">` — CSS custom variant: `@custom-variant dark (&:where(.dark, .dark *))`
- FOUC script in `layout.tsx`: `if(localStorage.getItem('theme')==='light') remove 'dark' else add 'dark'`

### Color tokens (CSS custom properties in `globals.css`)
```css
/* Light */
--bg: #F5F5FF  --bg-surface: #FFFFFF  --bg-elevated: #EEEEF8
--border: #DDDDF0  --border-muted: #C8C8E8
--text: #090914  --text-muted: #4A4A6E  --text-faint: #8080AA
--highlight: #059669

/* Dark */
--bg: #04040C  --bg-surface: #08081A  --bg-elevated: #0D0D22
--border: #16162E  --border-muted: #22223A
--text: #EEEEFF  --text-muted: #7878A8  --text-faint: #44446A
--highlight: #10B981
```

### Gradients (CSS classes in `globals.css`)
```css
.gradient-primary   /* violet #7C3AED → indigo #4F46E5 → sky #0EA5E9 */
.gradient-text      /* same range, with -webkit-text-fill-color: transparent */
.gradient-shopzy    /* emerald #10B981 → sky #0EA5E9 */
.gradient-seek      /* pink #EC4899 → violet #8B5CF6 */
.gradient-aws       /* amber #F59E0B → red #EF4444 */
.hero-bg            /* layered radial gradients + dot-grid ::before pseudo */
.section-alt        /* bg-[var(--bg-surface)] for alternating sections */
.card-glow          /* hover shadow that matches card accent */
```

### Typography
- Font: **Geist** (sans) + **Geist Mono** — via `next/font/google`
- Display (Hero name): `text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight`
- Section headings: `text-3xl sm:text-4xl font-bold tracking-tight`
- Body: `text-[15px] leading-[1.85]`
- Badges/mono: `text-[11px] font-medium font-mono`

### Motion
- `AnimatedSection`: `initial={{ opacity:0, y:24 }}` → `animate={{ opacity:1, y:0 }}` via `useInView` once
- `useReducedMotion()`: if true → skip transforms, use 150ms opacity only
- Hero floating orbs: `animate={{ x:[0,20,0], y:[0,-20,0] }}` — `position: absolute`, pointer-events none
- All transitions: `ease: [0.25, 0.1, 0.25, 1]`, 450ms

---

## File Structure

```
src/
  app/
    layout.tsx        — fonts, FOUC script, JSON-LD, metadata
    page.tsx          — assembles all sections
    globals.css       — Tailwind import + all CSS tokens + gradient classes
    sitemap.ts        — MetadataRoute.Sitemap
    robots.ts         — MetadataRoute.Robots
  components/
    layout/
      Navbar.tsx      — sticky, glassmorphism on scroll, scroll-spy, ThemeToggle
      Footer.tsx      — minimal: copyright + icon links
    sections/
      Hero.tsx        — 'use client' (animated orbs + tagline ticker)
      About.tsx       — narrative + pull-quote blockquotes
      Projects.tsx    — 3-column grid of ProjectCard
      Experience.tsx  — vertical timeline with card entries
      Skills.tsx      — 6-group grid with icon + badges
      Education.tsx   — 2 cards
      Achievements.tsx — 3 cards with coloured icon accents
      Contact.tsx     — 4-link grid + résumé CTA
    ui/
      AnimatedSection.tsx  — 'use client' scroll-reveal wrapper
      Badge.tsx            — tech pill (default/outline/gradient variants)
      GradientText.tsx     — inline gradient span
      ProjectCard.tsx      — card with accent bar + glow hover
      ThemeToggle.tsx      — 'use client' sun/moon toggle
      SkipLink.tsx         — accessibility skip-to-main
      SocialIcons.tsx      — GithubIcon + LinkedinIcon (inline SVG)
  data/
    content.ts        — ALL copy (single source of truth)
  lib/
    utils.ts          — cn() = clsx + tailwind-merge
public/
  resume.pdf          — copy of ai_engineer_soundhar.pdf
.claude/
  commands/
    git-conventions.md — /git-conventions slash command
```

**RSC vs Client Components**: Only `Hero`, `Navbar`, `AnimatedSection`, `ThemeToggle` are `'use client'`. Everything else is a Server Component.

---

## Source of Truth — ALL Content

### Personal
```
Name:         Soundhar Krishnamoorthy
Email:        soundharkrishnamoorthy@gmail.com
Phone:        +61 420 246 400
GitHub:       https://github.com/soundhar07
LinkedIn:     https://www.linkedin.com/in/soundhar-krishnamoorthy-090674198
Headline:     AI Engineer & Software Engineer
Work rights:  Graduate Visa (485) · Valid to Apr 2029
Taglines:     "Building Agentic AI Workflows"
              "Full-Stack · Spring Boot & Vue.js"
              "AWS Certified AI Practitioner"
```

### Career Summary (About section — use verbatim)
Dynamic AI Engineer combining full-stack development industry experience with a strong academic foundation in software engineering and Artificial Intelligence. Equipped with an AWS AI Practitioner certification, I bring hands-on expertise building agentic workflows, RAG pipelines, and MCP servers. An adaptable, fast-learning and collaborative professional driven to apply sound software design and cloud-native infrastructure to solve real-world business challenges and deliver scalable, high-impact AI solutions.

### Experience

**Senior Software Engineer — LTIMindtree · July 2021 – Dec 2023 · Chennai, India · Hybrid**
- Engineered a full-stack AIOps assessment platform using Java, Spring Boot, and Vue.js (Quasar), reducing consulting turnaround time by **70%**
- Architected scalable RESTful APIs and normalised database schemas, implementing SQL indexing to achieve **sub-200ms** response latency under high-concurrency workloads
- Developed interactive data storytelling dashboards using Apache ECharts — visual heatmaps for executive decision-making
- Hardened system security: granular RBAC, Keycloak + Azure AD SSO, stateless JWT via Spring Security
- Accelerated testing lifecycle by **80%** with Python mock data scripts; JUnit + Mockito → **30% fewer** production defects
- Containerised with Docker + Nginx reverse proxy for on-premises Linux deployment
- Stack: Java · Spring Boot · Vue.js (Quasar) · PostgreSQL · Docker · Nginx · Keycloak · Azure DevOps

### Projects

**Shopzy — Australian Supermarket Shopping Agent**
GitHub: https://github.com/soundhar07/shopzy-ai-agent
- Conversational AI agent (LangGraph) finding deals across Coles, Woolworths, Aldi, Priceline, Chemist Warehouse
- Three-tier long-term memory (user profile, shopping list, instructions) via LangGraph InMemoryStore + Trustcall
- Custom MCP server (FastMCP) exposing live price search; two-mode strategy (broad/brand-specific) + fallback
- 5 specialised nodes, looping architecture, autonomous tool-call routing
- LangSmith tracing across all agent turns
- Stack: LangGraph · LangChain · MCP · Google Gemini · FastMCP · Pydantic · LangSmith
- Metrics: 5 retailers · 3-tier memory · LangSmith traced

**Generative AI for Job Ad Enrichment — SEEK Australia × UNSW**
GitHub: https://github.com/soundhar07/seek-job-ad-group-project
- Extraction pipeline: unstructured SEEK job ads → structured JSON (6 fields)
- Claude Haiku + LangChain: **84% salary accuracy**, **18 ads/sec**, **$0.003/1K tokens** — best accuracy-to-cost ratio
- Fine-tuned LLaMA-3-8B-Instruct (QLoRA rank 64, fp16, 3 epochs) on 5,913 Claude-annotated ads + grammar-constrained decoding via llama.cpp
- Stack: LangChain · Claude Haiku · LLaMA-3-8B · QLoRA · DistilBERT · HuggingFace · Pydantic
- Metrics: 84% accuracy · 18 ads/sec · $0.003/1K tokens · 5,913 training ads

**AWS Advisor — Serverless RAG Chatbot**
No public repo.
- Serverless RAG chatbot: ingests user-uploaded docs, Titan Embed v2, Claude 3 Sonnet, top-10 vector search
- Event-driven ingestion: EventBridge → SQS → Lambda + DLQ + auto-retry + DynamoDB status tracking
- Dual-response: Bedrock RetrieveAndGenerate primary + direct model fallback; citation resolution
- Stack: Amazon Bedrock · Claude 3 Sonnet · Titan Embed v2 · S3 Vectors · Lambda · DynamoDB · EventBridge · SQS · CloudFront
- Metrics: Top-10 vector search · Event-driven + DLQ · Cited answers

### Skills (grouped exactly as listed)
- **Agentic AI & ML**: LangChain · LangGraph · Strands · AWS Agentcore · MCP · RAG · Vector Databases · Prompt Engineering · Scikit-learn · PyTorch
- **Languages**: Python · SQL · Java · TypeScript
- **Backend & APIs**: FastAPI · Flask · Pydantic · Spring Boot · Hibernate/JPA · REST APIs
- **Frontend**: React · Vue.js · Angular
- **Cloud & DevOps**: AWS Bedrock · Lambda · S3 · DynamoDB · EventBridge · Docker · Git · CI/CD
- **Data & Analytics**: PowerBI · Pandas · NumPy · Matplotlib · Seaborn · Jupyter Notebooks

### Education
- **Master of Information Technology — AI Specialisation** · UNSW Sydney · Feb 2024 – Jan 2026 · WAM: Distinction (76)
  Coursework: NLP · Deep Learning & Neural Networks · Computer Vision · Big Data Management · Extended AI · Extended Cybersecurity · DSA · Algorithm Design · Computer Networks · Database Systems · Data Services Engineering
- **Bachelor of Engineering — Computer Science** · Anna University, Madras Institute of Technology Campus, Chennai · Aug 2017 – Apr 2021

### Achievements & Certifications
- **Hackathon Finalist**: Led Team "Bytebenders" as Captain to Top 10 out of 300+ teams, Global Solvathon Hackathon 2023, LTIMindtree
- **Batch Topper**: Ranked 1st out of 140+ peers in LTI Graduate freshers training programme 2021. Recognised in "Enabling the Champions" programme.
- **AWS Certified AI Practitioner** — Amazon Web Services

### Recommendations (pull-quotes in About section)
1. Pallavi Hoge (Data Scientist @ Fractal | Ex-SSE @ LTIMindtree): "Quick learner who adapts fast to new technologies… initiative-taking mindset… people can rely on when challenges arise."
2. Sandeep VY (SDE2 @ M2P Fintech | Ex-SSE @ LTIMindtree): "Contributed extensively in scalable REST APIs, Vue.js frontend, database design… ownership, technical clarity, ability to collaboratively solve challenges under pressure."

---

## Architecture Rules

1. **Do not invent content** — every metric, date, employer, and skill must come from the above source of truth
2. **Tailwind v4**: no `tailwind.config.ts`; all design tokens are CSS custom properties in `globals.css` under `:root` / `.dark` and exposed via `@theme inline`
3. **lucide-react 1.17.0**: `Github` and `Linkedin` icons are removed — always use `GithubIcon` / `LinkedinIcon` from `src/components/ui/SocialIcons.tsx`
4. **Dark mode default**: FOUC script must add `dark` class unless `localStorage.theme === 'light'`
5. **PDF**: `public/resume.pdf` — must be downloadable via `<a href="/resume.pdf" download>`
6. **RSC-first**: only add `"use client"` when component uses hooks or browser APIs
7. **No test framework** — verify with `npm run build` + visual review at localhost:3000

## Git Conventions
- **Commits**: Conventional Commits — `feat(hero):`, `fix(navbar):`, `chore:`, `style(tokens):` etc.
- **Branches**: Conventional Branch — `feat/hero-section`, `fix/dark-mode`, `chore/vercel-deployment`
- **Deploy gate**: NEVER deploy to Vercel without explicit user approval of local build

## SEO
- `layout.tsx` exports `metadata` with title, description, keywords, OG, Twitter card
- JSON-LD `Person` schema in `<head>` via `dangerouslySetInnerHTML`
- `src/app/sitemap.ts` and `src/app/robots.ts` using `MetadataRoute` types

## Deployment (after local approval)
```bash
gh repo create soundhar07/portfolio-website --public --source=. --remote=origin
git push -u origin main
# Then connect repo at vercel.com → New Project → Import
```
