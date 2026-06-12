import AnimatedSection from "@/components/ui/AnimatedSection";
import ProjectCard from "@/components/ui/ProjectCard";
import WordReveal from "@/components/ui/WordReveal";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-surface)]"
    >
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // PROJECTS
          </p>
          <WordReveal
            id="projects-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-3"
            delay={0.05}
          >
            What I've built
          </WordReveal>
          <p className="text-[var(--text-muted)] mb-10 max-w-2xl">
            End-to-end agentic AI systems and ML research — from production agent architectures
            to fine-tuned open-source models.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
