import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import { experience } from "@/data/content";
import { MapPin, Calendar, Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // EXPERIENCE
          </p>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-10"
          >
            Where I&apos;ve worked
          </h2>
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600 via-violet-600/30 to-transparent"
            aria-hidden="true"
          />

          {experience.map((job, i) => (
            <AnimatedSection key={i} delay={0.1} className="relative pl-16">
              {/* Timeline dot */}
              <div
                className="absolute left-4 top-1 w-4 h-4 rounded-full gradient-primary ring-4 ring-[var(--bg)]"
                aria-hidden="true"
              />

              <article
                className="pb-12"
                aria-labelledby={`job-${i}-title`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3
                      id={`job-${i}-title`}
                      className="text-xl font-bold text-[var(--text)]"
                    >
                      {job.title}
                    </h3>
                    <p className="text-base font-semibold text-violet-400 mt-0.5">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 sm:text-right">
                    <span className="flex sm:justify-end items-center gap-1.5 text-sm text-[var(--text-muted)]">
                      <Calendar size={13} aria-hidden="true" />
                      {job.period}
                    </span>
                    <span className="flex sm:justify-end items-center gap-1.5 text-sm text-[var(--text-faint)]">
                      <MapPin size={13} aria-hidden="true" />
                      {job.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 mb-5" role="list">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span
                        className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-violet-500"
                        aria-hidden="true"
                      />
                      <span>
                        {bullet.text}
                        {bullet.metric && (
                          <strong className="text-[var(--highlight)]"> {bullet.metric}</strong>
                        )}
                        {bullet.rest}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {job.stack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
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
