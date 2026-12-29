"use client";

import { LazyMotion, MotionConfig, domAnimation, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, x = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      // The tall top margin also reveals anything a fast scroll or jump has skipped past.
      viewport={{ once: true, margin: "100000px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </m.div>
  );
}

/** Slow vertical drift for a photo inside an overflow-hidden frame. */
export function Parallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <m.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0">
        {children}
      </m.div>
    </div>
  );
}
