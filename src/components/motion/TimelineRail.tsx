"use client";

import { m, useReducedMotion, useScroll } from "motion/react";
import { type ReactNode, useRef } from "react";

/** A vertical rail that fills in as the reader scrolls down the timeline. */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  return (
    <div ref={ref} className="relative">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-line" />
      <m.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute inset-y-0 left-0 w-0.5 origin-top bg-sky"
      />
      {children}
    </div>
  );
}
