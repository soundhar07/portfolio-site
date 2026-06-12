import AnimatedSection from "@/components/ui/AnimatedSection";
import { achievements } from "@/data/content";
import { Trophy, Star, Cloud } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy size={22} aria-hidden="true" />,
  Star:   <Star size={22} aria-hidden="true" />,
  Cloud:  <Cloud size={22} aria-hidden="true" />,
};

const accentMap: Record<string, { bg: string; text: string; ring: string }> = {
  violet: { bg: "bg-violet-600/10", text: "text-violet-400", ring: "ring-violet-600/20" },
  amber:  { bg: "bg-amber-500/10",  text: "text-amber-400",  ring: "ring-amber-500/20" },
  sky:    { bg: "bg-sky-500/10",    text: "text-sky-400",    ring: "ring-sky-500/20" },
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-surface)]"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // ACHIEVEMENTS
          </p>
          <h2
            id="achievements-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-10"
          >
            Recognition &amp; certifications
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => {
            const accent = accentMap[item.accent] ?? accentMap.violet;
            return (
              <AnimatedSection key={i} delay={i * 0.1}>
                <article
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 h-full"
                  aria-labelledby={`achievement-${i}-title`}
                >
                  <div
                    className={`inline-flex p-3 rounded-xl mb-4 ring-1 ${accent.bg} ${accent.text} ${accent.ring}`}
                  >
                    {iconMap[item.icon]}
                  </div>
                  <h3
                    id={`achievement-${i}-title`}
                    className="text-base font-bold text-[var(--text)] mb-2"
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
