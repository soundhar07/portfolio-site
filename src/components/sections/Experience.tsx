import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import WordReveal from "@/components/ui/WordReveal";
import { experience } from "@/data/content";
import { MapPin, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 section-alt"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-2 tracking-[0.2em] uppercase">// experience</p>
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
          <div className="absolute left-5 top-2 bottom-0 w-px bg-gradient-to-b from-violet-600 via-violet-600/30 to-transparent" aria-hidden="true" />

          {experience.map((job, i) => (
            <AnimatedSection key={i} delay={0.1} className="relative pl-14 pb-12">
              {/* Dot */}
              <div className="absolute left-[14px] top-1.5 w-[11px] h-[11px] rounded-full gradient-primary ring-[3px] ring-[var(--bg)]" aria-hidden="true" />

              <article aria-labelledby={`job-${i}-title`} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                  <div>
                    <h3 id={`job-${i}-title`} className="text-xl font-bold text-[var(--text)]">{job.title}</h3>
                    <p className="text-sm font-semibold gradient-text mt-0.5 inline-block">{job.company}</p>
                  </div>
                  <div className="flex flex-col gap-1 sm:items-end shrink-0">
                    <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
                      <Calendar size={11} aria-hidden="true" />{job.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-[var(--text-faint)]">
                      <MapPin size={11} aria-hidden="true" />{job.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 mb-5" role="list">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span className="mt-[9px] shrink-0 w-1 h-1 rounded-full bg-violet-500/70" aria-hidden="true" />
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
