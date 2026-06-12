import AnimatedSection from "@/components/ui/AnimatedSection";
import WordReveal from "@/components/ui/WordReveal";
import { personal } from "@/data/content";
import { Mail, Phone, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const contactLinks = [
  { icon: <Mail size={17} aria-hidden="true" />,     label: "Email",    value: "soundharkrishnamoorthy@gmail.com", href: `mailto:${personal.email}`,                 external: false },
  { icon: <Phone size={17} aria-hidden="true" />,    label: "Phone",    value: "+61 420 246 400",                  href: `tel:+61420246400`,                          external: false },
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
          <p className="text-xs font-mono text-violet-500 mb-2 tracking-[0.2em] uppercase">// contact</p>
          <WordReveal
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4 tracking-tight"
            highlight={{ "build": "gradient-text" }}
            delay={0.05}
          >
            Let's build something.
          </WordReveal>
          <p className="text-[var(--text-muted)] mb-10 text-[15px] leading-relaxed">
            Open to Software Engineer and AI Engineer roles in Australia.
            Reach out — I&apos;d love to connect.
          </p>
        </AnimatedSection>

        {/* Contact grid */}
        <AnimatedSection delay={0.1}>
          <div className="grid sm:grid-cols-2 gap-3 mb-8 text-left">
            {contactLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={`${link.label}: ${link.value}`}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-violet-500/40 hover:bg-violet-500/5 transition-all duration-200"
              >
                <span className="text-violet-400 shrink-0">{link.icon}</span>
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
            className="inline-flex items-center gap-2 px-8 py-3 gradient-primary text-white rounded-full font-semibold text-sm shadow-lg shadow-violet-950/50 hover:shadow-violet-700/40 hover:scale-[1.02] transition-all duration-200"
          >
            <Download size={15} />
            Download Résumé
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
