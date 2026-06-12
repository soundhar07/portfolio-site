import AnimatedSection from "@/components/ui/AnimatedSection";
import WordReveal from "@/components/ui/WordReveal";
import { about } from "@/data/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 section-alt"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-2 tracking-[0.2em] uppercase">
            About
          </p>
          <WordReveal
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-12 tracking-tight"
            delay={0.05}
          >
            Who I am
          </WordReveal>
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-12 lg:gap-20 items-start">
          {/* Narrative */}
          <AnimatedSection className="md:col-span-3 space-y-5" delay={0.1}>
            {about.summary.map((para, i) => (
              <p key={i} className="text-[15px] leading-[1.85] text-[var(--text-muted)]">
                {para}
              </p>
            ))}
          </AnimatedSection>

          {/* Pull-quotes */}
          <div className="md:col-span-2 space-y-5">
            {about.recommendations.map((rec, i) => (
              <AnimatedSection key={i} delay={0.18 + i * 0.1}>
                <blockquote className="relative rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 border-l-2 border-l-sky-500/40">
                  <span
                    className="absolute -top-3 left-4 text-5xl gradient-text leading-none select-none font-serif"
                    aria-hidden="true"
                  >"</span>
                  <p className="text-sm italic text-[var(--text-muted)] leading-relaxed pt-2">
                    {rec.quote}
                  </p>
                  <footer className="mt-3 pt-3 border-t border-[var(--border)]">
                    <cite className="not-italic flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-[var(--text)]">{rec.author}</span>
                      <span className="text-xs text-[var(--text-faint)]">{rec.title}</span>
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
