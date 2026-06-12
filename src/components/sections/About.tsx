import AnimatedSection from "@/components/ui/AnimatedSection";
import { about } from "@/data/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // ABOUT ME
          </p>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-10"
          >
            Who I am
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-10 lg:gap-16">
          {/* Narrative */}
          <AnimatedSection className="md:col-span-3 space-y-4" delay={0.1}>
            {about.summary.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-[var(--text-muted)]">
                {para}
              </p>
            ))}
          </AnimatedSection>

          {/* Recommendations */}
          <div className="md:col-span-2 space-y-6">
            {about.recommendations.map((rec, i) => (
              <AnimatedSection key={i} delay={0.15 + i * 0.1}>
                <blockquote className="relative pl-5 border-l-2 border-violet-600/40">
                  <span
                    className="absolute -top-2 -left-1 text-4xl gradient-text-primary leading-none select-none"
                    aria-hidden="true"
                  >
                    "
                  </span>
                  <p className="text-sm italic text-[var(--text-muted)] leading-relaxed pt-2">
                    {rec.quote}
                  </p>
                  <footer className="mt-3">
                    <cite className="not-italic">
                      <span className="block text-sm font-semibold text-[var(--text)]">
                        {rec.author}
                      </span>
                      <span className="block text-xs text-[var(--text-faint)]">
                        {rec.title}
                      </span>
                    </cite>
                  </footer>
                </blockquote>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
