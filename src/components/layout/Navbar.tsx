"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { personal } from "@/data/content";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]"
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
          className="flex items-center gap-2 font-bold text-[var(--text)] hover:opacity-80 transition-opacity"
          aria-label="Soundhar Krishnamoorthy — back to top"
        >
          <span className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">
            SK
          </span>
          <span className="hidden sm:block text-sm font-semibold">Soundhar</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Download size={14} />
            Résumé
          </a>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-4">
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={personal.resumePdf}
                download
                aria-label="Download Soundhar's résumé PDF"
                className="flex items-center gap-1.5 mt-2 px-3 py-2 text-sm font-medium gradient-primary text-white rounded-lg"
              >
                <Download size={14} />
                Download Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
