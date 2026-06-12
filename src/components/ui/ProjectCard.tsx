import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import Badge from "./Badge";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  gradient: string;
  problem: string;
  bullets: string[];
  metrics: string[];
  stack: string[];
  github: string | null;
}

export default function ProjectCard({ project }: { project: Project }) {
  const accentClass = {
    shopzy: "gradient-shopzy",
    seek:   "gradient-seek",
    aws:    "gradient-aws",
  }[project.gradient] ?? "gradient-primary";

  const glowColor = {
    shopzy: "hover:shadow-emerald-900/25",
    seek:   "hover:shadow-pink-900/25",
    aws:    "hover:shadow-amber-900/25",
  }[project.gradient] ?? "hover:shadow-violet-900/25";

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-2xl overflow-hidden",
        "bg-[var(--bg-surface)] border border-[var(--border)]",
        "transition-all duration-300",
        "hover:-translate-y-1.5 hover:border-[var(--border-muted)]",
        "hover:shadow-2xl",
        glowColor,
        "card-glow"
      )}
      aria-labelledby={`project-${project.id}-title`}
    >
      {/* Gradient accent top bar */}
      <div className={cn("h-[3px] w-full shrink-0", accentClass)} aria-hidden="true" />

      {/* Subtle top-corner glow matching accent */}
      <div
        className={cn("absolute top-0 right-0 w-40 h-40 opacity-[0.07] pointer-events-none rounded-bl-[100%]", accentClass)}
        aria-hidden="true"
      />

      <div className="relative flex flex-col flex-1 p-6 gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              id={`project-${project.id}-title`}
              className="text-base font-bold text-[var(--text)] leading-snug"
            >
              {project.title}
            </h3>
            <p className="text-xs text-[var(--text-faint)] mt-0.5 font-medium">{project.subtitle}</p>
          </div>
          <span className={cn("shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white", accentClass)}>
            {project.category}
          </span>
        </div>

        {/* Problem statement */}
        <p className="text-sm italic text-[var(--text-muted)] leading-relaxed border-l-2 border-[var(--border-muted)] pl-3">
          {project.problem}
        </p>

        {/* Bullets */}
        <ul className="space-y-2.5 flex-1" role="list">
          {project.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
              <span className="mt-[7px] shrink-0 w-1 h-1 rounded-full bg-violet-500/70" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Key metrics */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.metrics.map(m => (
            <span
              key={m}
              className="text-[11px] font-bold text-[var(--highlight)] bg-emerald-500/8 border border-emerald-500/20 px-2 py-0.5 rounded-full"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map(tech => (
            <Badge key={tech} variant="default">{tech}</Badge>
          ))}
        </div>

        {/* GitHub link */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-faint)] hover:text-violet-400 transition-colors mt-auto pt-1 group/link"
          >
            <GithubIcon size={13} />
            View on GitHub
            <ExternalLink size={10} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>
        )}
      </div>
    </article>
  );
}
