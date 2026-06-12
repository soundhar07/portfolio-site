"use client";

import { useReducedMotion, motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import Typewriter from "@/components/ui/Typewriter";
import { personal } from "@/data/content";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const d = (i: number) => (reduceMotion ? 0 : i * 0.12);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center overflow-hidden hero-bg"
    >
      {/* Ambient glow */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute -bottom-48 -left-48 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 65%)", filter: "blur(60px)" }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-5 md:max-w-[720px]">

          {/* Name */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: d(0) }}
            className="leading-[0.92] tracking-tighter"
          >
            <span className="block text-[clamp(3.5rem,10vw,7rem)] font-bold text-[var(--text-display)]">
              {personal.firstName}
            </span>
            <span className="block text-[clamp(2.8rem,8vw,5.5rem)] font-extralight text-[var(--text-muted)] opacity-80 -mt-1">
              {personal.lastName}
            </span>
          </motion.h1>

          {/* Specific headline — the actual niche */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: d(1.5) }}
            className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-[560px]"
          >
            {personal.headline}
          </motion.p>

          {/* Terminal typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d(2.5) }}
            className="w-full sm:w-auto"
          >
            <div className="inline-flex items-start gap-2.5 px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/70 backdrop-blur-sm w-full sm:w-auto">
              <span className="text-sky-400 font-mono text-sm select-none shrink-0 pt-px">›_</span>
              <Typewriter
                phrases={personal.taglines}
                typingSpeed={48}
                deletingSpeed={24}
                pauseAfterType={2200}
                pauseAfterDelete={350}
                className="text-sm font-mono text-[var(--text-faint)] tracking-wide min-w-0"
              />
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: d(3.5) }}
            className="flex flex-wrap justify-center md:justify-start gap-2.5"
          >
            <a
              href={personal.resumePdf}
              download
              aria-label="Download Soundhar's résumé PDF"
              className="flex items-center gap-2 px-5 py-2.5 gradient-primary text-white rounded-full font-semibold text-sm shadow-lg shadow-sky-950/30 hover:shadow-sky-700/30 hover:scale-[1.02] transition-all duration-200"
            >
              <Download size={14} />
              Download Résumé
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex items-center gap-2 px-4.5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-sky-500/50 hover:text-sky-400 hover:bg-sky-500/5 transition-all duration-200"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex items-center gap-2 px-4.5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-sky-500/50 hover:text-sky-400 hover:bg-sky-500/5 transition-all duration-200"
            >
              <LinkedinIcon size={14} />
              LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send Soundhar an email"
              className="flex items-center gap-2 px-4.5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full text-sm font-medium hover:border-sky-500/50 hover:text-sky-400 hover:bg-sky-500/5 transition-all duration-200"
            >
              <Mail size={14} />
              Email Me
            </a>
          </motion.div>

          {/* Availability — below CTAs, not above name */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d(4.5) }}
            className="flex items-center gap-2 text-xs text-[var(--text-faint)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)]" aria-hidden="true" />
            Available immediately · Sydney, AU
          </motion.p>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-faint)] hover:text-sky-400 transition-colors"
      >
        <motion.div
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
