import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import WordReveal from "@/components/ui/WordReveal";
import { skillTiers } from "@/data/content";
import { cn } from "@/lib/utils";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-2 tracking-[0.2em] uppercase">Skills</p>
          <WordReveal
            id="skills-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-12 tracking-tight"
            delay={0.05}
          >
            What I work with
          </WordReveal>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <div className="border border-[var(--border)] rounded-2xl overflow-hidden bg-[var(--bg-surface)]">
            {skillTiers.map((tier, i) => (
              <div
                key={tier.tier}
                className={cn(
                  "flex flex-col sm:flex-row sm:items-start gap-3 px-5 py-4 sm:py-5",
                  i < skillTiers.length - 1 ? "border-b border-[var(--border)]" : "",
                  "hover:bg-[var(--bg-elevated)] transition-colors duration-150"
                )}
              >
                {/* Tier label */}
                <div className="sm:w-52 shrink-0 pt-0.5 flex flex-col gap-0.5">
                  <span className="text-xs font-mono text-sky-400 font-medium tracking-wide">
                    {tier.tier}
                  </span>
                  <span className="text-[10px] text-[var(--text-faint)]">{tier.subtitle}</span>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-1.5" aria-label={`${tier.tier} skills`}>
                  {tier.items.map(skill => (
                    <Badge key={skill} variant="outline">{skill}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
