"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/data/content";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setTaglineIndex(i => (i + 1) % personal.taglines.length); setVisible(true); }, 350);
    }, 3200);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const d = (i: number) => (reduceMotion ? 0 : i * 0.12);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden hero-bg"
    >
      {/* Floating orbs */}
      {!reduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)", filter: "blur(40px)" }}
            animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(14,165,233,0.16) 0%, transparent 70%)", filter: "blur(50px)" }}
            animate={{ x: [0, -24, 0], y: [0, 16, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="pointer-events-none absolute top-1/3 right-1/4 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(79,70,229,0.12) 0%, transparent 70%)", filter: "blur(35px)" }}
            animate={{ x: [0, 14, -8, 0], y: [0, -10, 8, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          />
        </>
      )}

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-5">

        {/* Work rights badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: d(0) }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-[var(--border-muted)] text-[var(--text-muted)] bg-[var(--bg-surface)]/80 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)]" aria-hidden="true" />
            {personal.workRights}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: d(1) }}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none"
        >
          <span className="gradient-text">{personal.firstName}</span>
          <br className="sm:hidden" />
          <span className="text-[var(--text)]"> {personal.lastName}</span>
        </motion.h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: d(2) }}
          className="text-lg sm:text-xl text-[var(--text-muted)] font-medium tracking-wide"
        >
          {personal.headline}
        </motion.p>

        {/* Tagline ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d(3) }}
          className="h-7 flex items-center gap-2"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="text-violet-500" aria-hidden="true">›</span>
          <motion.span
            key={taglineIndex}
            initial={reduceMotion ? {} : { opacity: 0, y: 6 }}
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -6 }}
            transition={{ duration: 0.3 }}
            className="text-sm font-mono text-[var(--text-faint)] tracking-wide"
          >
            {personal.taglines[taglineIndex]}
          </motion.span>
        </motion.div>

        {/* Divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: d(3.5) }}
          className="w-24 h-px gradient-primary"
          aria-hidden="true"
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: d(4) }}
          className="flex flex-wrap justify-center gap-3 pt-1"
        >
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="flex items-center gap-2 px-6 py-2.5 gradient-primary text-white rounded-full font-semibold text-sm shadow-lg shadow-violet-950/50 hover:shadow-violet-700/40 hover:scale-[1.02] transition-all duration-200"
          >
            <Download size={14} />
            Download Résumé
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-violet-500/60 hover:text-[var(--text)] hover:bg-violet-500/5 transition-all duration-200"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-sky-500/60 hover:text-[var(--text)] hover:bg-sky-500/5 transition-all duration-200"
          >
            <LinkedinIcon size={14} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send Soundhar an email"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-violet-500/60 hover:text-[var(--text)] hover:bg-violet-500/5 transition-all duration-200"
          >
            <Mail size={14} />
            Email Me
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-faint)] hover:text-violet-400 transition-colors"
      >
        <motion.div
          animate={reduceMotion ? {} : { y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.a>
    </section>
  );
}
