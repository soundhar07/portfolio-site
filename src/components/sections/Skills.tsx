import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import { skills } from "@/data/content";
import { Bot, Code2, Server, Monitor, Cloud, BarChart2 } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Bot:      <Bot size={18} aria-hidden="true" />,
  Code2:    <Code2 size={18} aria-hidden="true" />,
  Server:   <Server size={18} aria-hidden="true" />,
  Monitor:  <Monitor size={18} aria-hidden="true" />,
  Cloud:    <Cloud size={18} aria-hidden="true" />,
  BarChart2:<BarChart2 size={18} aria-hidden="true" />,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-surface)]"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // SKILLS
          </p>
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-10"
          >
            What I work with
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <AnimatedSection key={group.category} delay={i * 0.07}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 h-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-violet-400">{iconMap[group.icon]}</span>
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5" aria-label={`${group.category} skills`}>
                  {group.items.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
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
