import { Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-faint)] text-center sm:text-left">
          © 2026 Soundhar Krishnamoorthy · Built with Next.js &amp; Tailwind CSS using Claude
        </p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className="p-2 text-[var(--text-faint)] hover:text-[var(--text)] transition-colors"
          >
            <Mail size={16} />
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 text-[var(--text-faint)] hover:text-[var(--text)] transition-colors"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 text-[var(--text-faint)] hover:text-[var(--text)] transition-colors"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="p-2 text-[var(--text-faint)] hover:text-[var(--text)] transition-colors"
          >
            <Download size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
