import AnimatedSection from "@/components/ui/AnimatedSection";
import { personal } from "@/data/content";
import { Mail, Phone, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const contactLinks = [
  {
    icon: <Mail size={18} aria-hidden="true" />,
    label: "Email",
    value: "soundharkrishnamoorthy@gmail.com",
    href: `mailto:${personal.email}`,
  },
  {
    icon: <Phone size={18} aria-hidden="true" />,
    label: "Phone",
    value: "+61 420 246 400",
    href: `tel:${personal.phone.replace(/\s/g, "")}`,
  },
  {
    icon: <GithubIcon size={18} />,
    label: "GitHub",
    value: "soundhar07",
    href: personal.github,
    external: true,
  },
  {
    icon: <LinkedinIcon size={18} />,
    label: "LinkedIn",
    value: "Soundhar Krishnamoorthy",
    href: personal.linkedin,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-xs font-mono text-violet-500 mb-3 tracking-widest uppercase">
            // CONTACT
          </p>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4"
          >
            Let&apos;s{" "}
            <span className="gradient-text-primary">build</span>{" "}
            something.
          </h2>
          <p className="text-[var(--text-muted)] mb-10 max-w-lg mx-auto">
            Open to Software Engineer and AI Engineer roles in Australia.
            Reach out — I&apos;d love to connect.
          </p>
        </AnimatedSection>

        {/* Contact links */}
        <AnimatedSection delay={0.1}>
          <div className="grid sm:grid-cols-2 gap-3 mb-8">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={`${link.label}: ${link.value}`}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-violet-600/40 transition-colors text-left"
              >
                <span className="text-violet-400 shrink-0">{link.icon}</span>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-faint)] mb-0.5">{link.label}</p>
                  <p className="text-sm font-medium truncate">{link.value}</p>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* Resume CTA */}
        <AnimatedSection delay={0.2}>
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="inline-flex items-center gap-2 px-8 py-3.5 gradient-primary text-white rounded-full font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-violet-900/30"
          >
            <Download size={16} />
            Download Résumé
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
