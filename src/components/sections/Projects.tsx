import AnimatedSection from "@/components/ui/AnimatedSection";
import ProjectCard from "@/components/ui/ProjectCard";
import WordReveal from "@/components/ui/WordReveal";
import Badge from "@/components/ui/Badge";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/content";
import { cn } from "@/lib/utils";

export default function Projects() {
  const [featured, ...rest] = projects;

  const featuredAccent = {
    shopzy: "gradient-shopzy",
    seek:   "gradient-seek",
    aws:    "gradient-aws",
  }[featured.gradient] ?? "gradient-primary";

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-surface)]"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-3 tracking-[0.2em] uppercase">Projects</p>
          <WordReveal
            id="projects-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-3"
            delay={0.05}
          >
            What I&apos;ve built
          </WordReveal>
          <p className="text-[var(--text-muted)] mb-10 max-w-2xl text-[15px]">
            End-to-end agentic AI systems and ML research — from production agent architectures
            to fine-tuned open-source models.
          </p>
        </AnimatedSection>

        {/* Featured project — Shopzy */}
        <AnimatedSection delay={0.08} className="mb-6">
          <article
            className={cn(
              "relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-surface)]",
              "hover:border-[var(--border-muted)] hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-300",
              "card-glow"
            )}
            aria-labelledby={`project-${featured.id}-title`}
          >
            {/* Gradient bar */}
            <div className={cn("h-[3px] w-full", featuredAccent)} aria-hidden="true" />

            {/* Corner wash */}
            <div
              className={cn("absolute top-0 right-0 w-72 h-72 opacity-[0.05] pointer-events-none rounded-bl-[100%]", featuredAccent)}
              aria-hidden="true"
            />

            <div className="relative p-6 sm:p-8 grid md:grid-cols-2 gap-8">
              {/* Left: headline */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3 flex-wrap">
                  <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white", featuredAccent)}>
                    Featured Project
                  </span>
                  <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white opacity-75", featuredAccent)}>
                    {featured.category}
                  </span>
                </div>

                <div>
                  <h3
                    id={`project-${featured.id}-title`}
                    className="text-2xl sm:text-3xl font-bold text-[var(--text)] leading-tight"
                  >
                    {featured.title}
                  </h3>
                  <p className="text-sm text-[var(--text-faint)] mt-1 font-medium">{featured.subtitle}</p>
                </div>

                <p className="text-[15px] italic text-[var(--text-muted)] leading-relaxed border-l-2 border-emerald-500/40 pl-4">
                  {featured.problem}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2">
                  {featured.metrics.map(m => (
                    <span
                      key={m}
                      className="text-[11px] font-bold text-sky-400 bg-sky-500/8 border border-sky-500/20 px-2.5 py-1 rounded-full"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {featured.stack.map(tech => (
                    <Badge key={tech} variant="default">{tech}</Badge>
                  ))}
                </div>

                {featured.github && (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${featured.title} source code on GitHub`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-faint)] hover:text-sky-400 transition-colors group/link w-fit"
                  >
                    <GithubIcon size={13} />
                    View on GitHub
                    <ExternalLink size={10} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>

              {/* Right: bullets */}
              <div className="flex flex-col gap-3">
                <p className="text-xs font-mono text-sky-400 tracking-widest uppercase">How it works</p>
                <ul className="space-y-4" role="list">
                  {featured.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-400/60" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </AnimatedSection>

        {/* Remaining projects — 2-col grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <AnimatedSection key={project.id} delay={0.1 + i * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
