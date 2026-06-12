# Git Conventions for This Project

## Conventional Commits
**Spec:** https://www.conventionalcommits.org/en/v1.0.0/

Format: `<type>[optional scope]: <description>`

### Allowed types
| Type | When to use |
|------|-------------|
| `feat` | New feature or section |
| `fix` | Bug or layout fix |
| `chore` | Scaffold, config, installs, file copies |
| `style` | Design tokens, CSS, Tailwind config |
| `refactor` | Internal restructure, no behaviour change |
| `perf` | Bundle size, image optimisation |
| `docs` | CLAUDE.md, README updates |
| `test` | A11y or Lighthouse QA changes |
| `ci` | CI/CD pipeline changes |

### Breaking changes
Use `!` before colon: `feat!:` or add `BREAKING CHANGE:` footer.

### Project examples
```
chore: scaffold next.js 16 project with typescript and tailwind
chore: copy resume pdf to public directory
style(tokens): configure dark-mode color palette and geist fonts
feat(hero): add hero section with animated typewriter and cta buttons
feat(projects): add project cards for shopzy, seek, and aws advisor
feat(navbar): add sticky navbar with scroll-spy and theme toggle
fix(hero): correct gradient text contrast in light mode
perf: optimise bundle and add next/image width height attributes
docs: update claude.md with full profile context
```

---

## Conventional Branch
**Spec:** https://conventionalbranch.org

Format: `<type>/<description>` — lowercase, hyphens, no consecutive/leading/trailing hyphens.

### Allowed prefixes
`feature/` · `feat/` · `bugfix/` · `fix/` · `hotfix/` · `release/` · `chore/`

Trunk branches (`main`, `master`, `develop`) need no prefix.

### Project branch examples
```
feat/initial-scaffold
feat/design-system
feat/hero-section
feat/about-section
feat/projects-section
feat/experience-section
feat/skills-section
feat/education-section
feat/achievements-section
feat/contact-section
feat/seo-metadata
chore/vercel-deployment       ← only after user approves local build
```

### Rules
- Lowercase only — no uppercase, underscores, or spaces
- Hyphens as word separators
- No consecutive hyphens (`--`), no leading hyphen (`-foo`), no trailing hyphen (`foo-`)
