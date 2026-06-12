import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import WordReveal from "@/components/ui/WordReveal";
import { experience } from "@/data/content";
import { MapPin, Calendar, ArrowUp } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 section-alt"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-2 tracking-[0.2em] uppercase">Experience</p>
          <WordReveal
            id="experience-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-12 tracking-tight"
            delay={0.05}
          >
            Where I've worked
          </WordReveal>
        </AnimatedSection>

        <div className="relative">
          {/* Timeline track */}
          <div className="absolute left-5 top-2 bottom-0 w-px bg-gradient-to-b from-sky-400 via-sky-400/25 to-transparent" aria-hidden="true" />

          {experience.map((job, i) => (
            <AnimatedSection key={i} delay={0.1} className="relative pl-14 pb-12">
              {/* Timeline dot */}
              <div className="absolute left-[14px] top-1.5 w-[11px] h-[11px] rounded-full gradient-primary ring-[3px] ring-[var(--bg-surface)] shadow-[0_0_8px_2px_rgba(56,189,248,0.3)]" aria-hidden="true" />

              <article aria-labelledby={`job-${i}-title`} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
                {/* Header: company + meta */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                  <div className="min-w-0">
                    <h3 id={`job-${i}-title`} className="text-xl font-bold text-[var(--text)]">{job.company}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-faint)] mt-1">
                      <MapPin size={11} aria-hidden="true" />
                      {job.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium shrink-0">
                    <Calendar size={11} aria-hidden="true" />
                    {job.period}
                  </div>
                </div>

                {/* Role progression */}
                {"roles" in job && job.roles && (
                  <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
                    {job.roles.map((role, ri) => (
                      <div
                        key={ri}
                        className={`flex items-center justify-between px-4 py-3 gap-4 ${ri < job.roles.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {ri === 0 ? (
                            <span className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400" aria-label="Current/latest role">
                              <ArrowUp size={11} />
                            </span>
                          ) : (
                            <span className="shrink-0 w-5 h-5 rounded-full bg-[var(--border-muted)] flex items-center justify-center" aria-hidden="true">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-faint)]" />
                            </span>
                          )}
                          <span className={ri === 0 ? "text-sm font-semibold gradient-text inline-block" : "text-sm text-[var(--text-muted)]"}>
                            {role.title}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--text-faint)] font-medium shrink-0">{role.period}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bullets */}
                <ul className="space-y-3 mb-5" role="list">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span className="mt-[9px] shrink-0 w-1 h-1 rounded-full bg-sky-400/60" aria-hidden="true" />
                      <span>
                        {bullet.text}
                        {bullet.metric && (
                          <strong className="text-[var(--highlight)] font-semibold"> {bullet.metric}</strong>
                        )}
                        {bullet.rest}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]" aria-label="Technologies used">
                  {job.stack.map(tech => (
                    <Badge key={tech} variant="default">{tech}</Badge>
                  ))}
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
