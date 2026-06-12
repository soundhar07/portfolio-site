"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { personal } from "@/data/content";

const navLinks = [
  { label: "About",      href: "#about"       },
  { label: "Projects",   href: "#projects"    },
  { label: "Experience", href: "#experience"  },
  { label: "Skills",     href: "#skills"      },
  { label: "Education",  href: "#education"   },
  { label: "Contact",    href: "#contact"     },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy */
  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      entries => {
        const hit = entries.find(e => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "dark:bg-[#04040C]/80 bg-white/80 backdrop-blur-xl border-b border-[var(--border)] shadow-sm shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#"
          aria-label="Soundhar Krishnamoorthy — back to top"
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center text-white text-xs font-bold shadow-md shadow-violet-900/40 group-hover:shadow-violet-700/60 transition-shadow">
            SK
          </span>
          <span className="hidden sm:block text-sm font-semibold text-[var(--text)] group-hover:text-violet-400 transition-colors">
            Soundhar
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-0.5" role="list">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm rounded-lg transition-all duration-150 ${
                  active === link.href.slice(1)
                    ? "text-[var(--text)] bg-[var(--bg-elevated)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-elevated)]"
                }`}
              >
                {active === link.href.slice(1) && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-500" aria-hidden="true" />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="hidden md:flex items-center gap-1.5 px-4 py-1.5 text-sm font-semibold gradient-primary text-white rounded-full hover:opacity-90 hover:scale-[1.02] transition-all shadow-md shadow-violet-900/30"
          >
            <Download size={13} />
            Résumé
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] transition-colors"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden dark:bg-[#04040C]/95 bg-white/95 backdrop-blur-xl border-b border-[var(--border)] px-4 py-3">
          <ul className="flex flex-col gap-0.5" role="list">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={personal.resumePdf}
                download
                aria-label="Download Soundhar's résumé PDF"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold gradient-primary text-white rounded-full"
              >
                <Download size={13} />
                Download Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
