"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterType?: number;
  pauseAfterDelete?: number;
  className?: string;
  cursorClassName?: string;
  prefix?: string;
}

type Phase = "typing" | "pausing" | "deleting" | "waiting";

export default function Typewriter({
  phrases,
  typingSpeed = 55,
  deletingSpeed = 28,
  pauseAfterType = 1800,
  pauseAfterDelete = 400,
  className,
  cursorClassName,
  prefix,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Cursor blink */
  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(id);
  }, [reduceMotion]);

  /* Typing state machine */
  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(phrases[phraseIdx]);
      return;
    }

    const current = phrases[phraseIdx];

    if (phase === "typing") {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, typingSpeed);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("pausing"), pauseAfterType);
      }
    }

    if (phase === "pausing") {
      timeoutRef.current = setTimeout(() => setPhase("deleting"), 0);
    }

    if (phase === "deleting") {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(prev => prev.slice(0, -1));
        }, deletingSpeed);
      } else {
        timeoutRef.current = setTimeout(() => {
          setPhraseIdx(i => (i + 1) % phrases.length);
          setPhase("waiting");
        }, pauseAfterDelete);
      }
    }

    if (phase === "waiting") {
      timeoutRef.current = setTimeout(() => setPhase("typing"), 0);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, phase, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseAfterType, pauseAfterDelete, reduceMotion]);

  /* When phrase index changes (after delete completes), reset displayed */
  useEffect(() => {
    if (phase === "typing" && displayed === "") {
      /* already reset by delete loop — nothing to do */
    }
  }, [phraseIdx, phase, displayed]);

  const showCursor = !reduceMotion && cursorVisible;

  return (
    <span className={cn("inline-flex items-baseline gap-[2px]", className)} aria-live="polite" aria-atomic="true">
      {prefix && <span className="text-violet-500 select-none">{prefix}</span>}
      <span>{displayed}</span>
      <span
        className={cn(
          "inline-block w-[2px] h-[1.1em] rounded-[1px] translate-y-[1px] transition-opacity duration-75",
          "bg-violet-400",
          showCursor ? "opacity-100" : "opacity-0",
          cursorClassName
        )}
        aria-hidden="true"
      />
    </span>
  );
}
