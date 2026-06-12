import AnimatedSection from "@/components/ui/AnimatedSection";
import WordReveal from "@/components/ui/WordReveal";
import { personal } from "@/data/content";
import { Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const contactLinks = [
  { icon: <Mail size={17} aria-hidden="true" />,     label: "Email",    value: "soundharkrishnamoorthy@gmail.com", href: `mailto:${personal.email}`,                 external: false },
  { icon: <GithubIcon size={17} />,                  label: "GitHub",   value: "soundhar07",                       href: personal.github,                             external: true  },
  { icon: <LinkedinIcon size={17} />,                label: "LinkedIn", value: "Soundhar Krishnamoorthy",          href: personal.linkedin,                           external: true  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-xs font-mono text-sky-400 mb-2 tracking-[0.2em] uppercase">Contact</p>
          <WordReveal
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4 tracking-tight"
            delay={0.05}
          >
            Let&apos;s build something.
          </WordReveal>
          <p className="text-[var(--text-muted)] mb-3 text-[15px] leading-relaxed">
            Open to Software Engineer and AI Engineer roles in Australia.
            Reach out — I&apos;d love to connect.
          </p>

          {/* Availability signal */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 text-sm text-emerald-400 font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)] animate-pulse" aria-hidden="true" />
            Available immediately 
          </div>
        </AnimatedSection>

        {/* Contact grid */}
        <AnimatedSection delay={0.1}>
          <div className="grid sm:grid-cols-3 gap-3 mb-8 text-left">
            {contactLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={`${link.label}: ${link.value}`}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-sky-500/40 hover:bg-sky-500/5 transition-all duration-200"
              >
                <span className="text-sky-400 shrink-0">{link.icon}</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[var(--text-faint)] mb-0.5 font-medium uppercase tracking-wide">{link.label}</p>
                  <p className="text-sm font-medium truncate">{link.value}</p>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={0.2}>
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="inline-flex items-center gap-2 px-8 py-3 gradient-primary text-white rounded-full font-semibold text-sm shadow-lg shadow-sky-950/30 hover:shadow-sky-700/30 hover:scale-[1.02] transition-all duration-200"
          >
            <Download size={15} />
            Download Résumé
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
