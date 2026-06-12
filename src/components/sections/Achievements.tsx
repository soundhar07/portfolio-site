import AnimatedSection from "@/components/ui/AnimatedSection";
import WordReveal from "@/components/ui/WordReveal";
import { achievements } from "@/data/content";
import { Trophy, Star, Cloud } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy size={20} aria-hidden="true" />,
  Star:   <Star size={20} aria-hidden="true" />,
  Cloud:  <Cloud size={20} aria-hidden="true" />,
};

const accentStyles: Record<string, { icon: string; glow: string }> = {
  violet: { icon: "text-sky-400 bg-sky-500/10 ring-1 ring-sky-500/20", glow: "group-hover:shadow-sky-900/15" },
  amber:  { icon: "text-sky-400 bg-sky-500/10 ring-1 ring-sky-500/20", glow: "group-hover:shadow-sky-900/15" },
  sky:    { icon: "text-sky-400 bg-sky-500/10 ring-1 ring-sky-500/20", glow: "group-hover:shadow-sky-900/15" },
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 section-alt"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-2 tracking-[0.2em] uppercase">Achievements</p>
          <WordReveal
            id="achievements-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-12 tracking-tight"
            delay={0.05}
          >
            Recognition & certifications
          </WordReveal>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item, i) => {
            const s = accentStyles[item.accent] ?? accentStyles.amber;
            return (
              <AnimatedSection key={i} delay={i * 0.1}>
                <article
                  className={`group rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 h-full hover:-translate-y-1 hover:border-[var(--border-muted)] hover:shadow-xl transition-all duration-300 ${s.glow}`}
                  aria-labelledby={`achievement-${i}-title`}
                >
                  <div className={`inline-flex p-2.5 rounded-xl mb-4 ${s.icon}`}>
                    {iconMap[item.icon]}
                  </div>
                  <h3 id={`achievement-${i}-title`} className="text-base font-bold text-[var(--text)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.description}</p>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
