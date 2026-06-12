"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  children: string;
  as?: "h2" | "h3" | "p" | "span";
  className?: string;
  /** Map a specific word (exact match, case-sensitive) to extra className(s) */
  highlight?: Record<string, string>;
  delay?: number;
  stagger?: number;
  id?: string;
}

export default function WordReveal({
  children,
  as: Tag = "h2",
  className,
  highlight = {},
  delay = 0,
  stagger = 0.07,
  id,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();

  const words = children.split(" ");

  if (reduceMotion) {
    return (
      <Tag ref={ref as never} id={id} className={className}>
        {words.map((word, i) => (
          <span key={i}>
            {highlight[word]
              ? <span className={highlight[word]}>{word}</span>
              : word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref as never} id={id} className={cn("overflow-hidden", className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[1.15]">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "0.35em" }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.35em" }}
            transition={{
              duration: 0.42,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {highlight[word]
              ? <span className={highlight[word]}>{word}</span>
              : word}
          </motion.span>
          {i < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
}
