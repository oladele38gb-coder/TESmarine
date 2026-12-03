"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";

/**
 * Moves its content a little slower than the page as it scrolls past (a gentle depth cue).
 * The content is oversized by `amount` so no edge ever shows. Off under reduced motion.
 */
export function Parallax({
  children,
  className = "",
  amount = 10,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <m.div
        style={{
          y: reduce ? 0 : y,
          top: `-${amount + 2}%`,
          bottom: `-${amount + 2}%`,
        }}
        className="absolute inset-x-0"
      >
        {children}
      </m.div>
    </div>
  );
}
