import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import Badge from "./Badge";
import { cn } from "@/lib/utils";

interface Bullet {
  text: string;
}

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
  const gradientClass = {
    shopzy: "gradient-shopzy",
    seek: "gradient-seek",
    aws: "gradient-aws",
  }[project.gradient] ?? "gradient-primary";

  return (
    <article
      className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-950/20 transition-all duration-300"
      aria-labelledby={`project-${project.id}-title`}
    >
      {/* Gradient accent bar */}
      <div className={cn("h-1.5 w-full", gradientClass)} aria-hidden="true" />

      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3
              id={`project-${project.id}-title`}
              className="text-lg font-bold text-[var(--text)] leading-tight"
            >
              {project.title}
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">{project.subtitle}</p>
          </div>
          <Badge variant="gradient" className="shrink-0 text-[10px]">
            {project.category}
          </Badge>
        </div>

        {/* Problem */}
        <p className="text-sm italic text-[var(--text-muted)] leading-relaxed">
          {project.problem}
        </p>

        {/* Bullets */}
        <ul className="space-y-2 flex-1" role="list">
          {project.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-2 text-sm text-[var(--text-muted)]">
              <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-violet-500" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Metrics */}
        <div className="flex flex-wrap gap-1.5">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="text-xs font-semibold text-[var(--highlight)] bg-[var(--bg-elevated)] px-2 py-0.5 rounded-full"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Links */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors mt-auto pt-2"
          >
            <GithubIcon size={15} />
            View on GitHub
            <ExternalLink size={12} />
          </a>
        )}
      </div>
    </article>
  );
}
