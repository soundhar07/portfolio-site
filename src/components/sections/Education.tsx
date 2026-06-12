import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import WordReveal from "@/components/ui/WordReveal";
import { education } from "@/data/content";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // EDUCATION
          </p>
          <WordReveal
            id="education-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-10"
            delay={0.05}
          >
            Academic background
          </WordReveal>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <article
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 h-full"
                aria-labelledby={`edu-${i}-degree`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="mt-0.5 p-2 rounded-lg bg-violet-600/10 text-violet-400 shrink-0">
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3
                      id={`edu-${i}-degree`}
                      className="text-base font-bold text-[var(--text)] leading-tight"
                    >
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-violet-400 mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] mb-4">
                  <Calendar size={13} aria-hidden="true" />
                  {edu.period}
                </div>

                {edu.grade && (
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {edu.grade}
                    </span>
                  </div>
                )}

                {edu.coursework.length > 0 && (
                  <div>
                    <p className="text-xs text-[var(--text-faint)] mb-2 font-medium uppercase tracking-wide">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <Badge key={course} variant="default">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
