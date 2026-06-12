import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import WordReveal from "@/components/ui/WordReveal";
import { skills } from "@/data/content";
import { Bot, Code2, Server, Monitor, Cloud, BarChart2 } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Bot:       <Bot size={17} aria-hidden="true" />,
  Code2:     <Code2 size={17} aria-hidden="true" />,
  Server:    <Server size={17} aria-hidden="true" />,
  Monitor:   <Monitor size={17} aria-hidden="true" />,
  Cloud:     <Cloud size={17} aria-hidden="true" />,
  BarChart2: <BarChart2 size={17} aria-hidden="true" />,
};

const iconColors = ["text-violet-400", "text-sky-400", "text-indigo-400", "text-pink-400", "text-amber-400", "text-emerald-400"];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-2 tracking-[0.2em] uppercase">// skills</p>
          <WordReveal
            id="skills-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-12 tracking-tight"
            delay={0.05}
          >
            What I work with
          </WordReveal>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((group, i) => (
            <AnimatedSection key={group.category} delay={i * 0.07}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 h-full hover:border-[var(--border-muted)] transition-colors group">
                {/* Category header */}
                <div className="flex items-center gap-2.5 mb-4">
                  <span className={`p-1.5 rounded-lg bg-[var(--bg-elevated)] ${iconColors[i % iconColors.length]}`}>
                    {iconMap[group.icon]}
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--text)]">{group.category}</h3>
                </div>
                {/* Skill chips */}
                <div className="flex flex-wrap gap-1.5" aria-label={`${group.category} technologies`}>
                  {group.items.map(skill => (
                    <Badge key={skill} variant="outline">{skill}</Badge>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
