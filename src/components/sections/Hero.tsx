"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/data/content";

const taglineVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setTaglineIndex((i) => (i + 1) % personal.taglines.length);
        setVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  const stagger = (i: number) => (reduceMotion ? 0 : i * 0.1);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 hero-glow"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">

        {/* Work rights badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: stagger(0) }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-muted)] text-[var(--text-muted)] bg-[var(--bg-surface)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            {personal.workRights}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: stagger(1) }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text)]"
        >
          <span className="gradient-text-primary">{personal.firstName}</span>{" "}
          {personal.lastName}
        </motion.h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: stagger(2) }}
          className="text-xl sm:text-2xl text-[var(--text-muted)] font-medium"
        >
          {personal.headline}
        </motion.p>

        {/* Animated tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: stagger(3) }}
          className="h-8 flex items-center"
          aria-live="polite"
          aria-atomic="true"
        >
          <motion.span
            key={taglineIndex}
            variants={taglineVariants}
            initial="hidden"
            animate={visible ? "visible" : "exit"}
            transition={{ duration: 0.3 }}
            className="text-sm sm:text-base text-[var(--text-faint)] font-mono"
          >
            {personal.taglines[taglineIndex]}
          </motion.span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: stagger(4) }}
          className="flex flex-wrap justify-center gap-3 mt-2"
        >
          <a
            href={personal.resumePdf}
            download
            aria-label="Download Soundhar's résumé PDF"
            className="flex items-center gap-2 px-5 py-2.5 gradient-primary text-white rounded-full font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-violet-900/30"
          >
            <Download size={15} />
            Download Résumé
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full font-semibold text-sm hover:text-[var(--text)] hover:border-[var(--text-muted)] transition-colors"
          >
            <GithubIcon size={15} />
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full font-semibold text-sm hover:text-[var(--text)] hover:border-[var(--text-muted)] transition-colors"
          >
            <LinkedinIcon size={15} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send Soundhar an email"
            className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-muted)] text-[var(--text-muted)] rounded-full font-semibold text-sm hover:text-[var(--text)] hover:border-[var(--text-muted)] transition-colors"
          >
            <Mail size={15} />
            Email Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors"
      >
        <motion.div
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
}
