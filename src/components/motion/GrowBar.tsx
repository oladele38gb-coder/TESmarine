"use client";

import { m, useInView } from "motion/react";
import { useRef } from "react";
import { easeOut } from "./ease";

/**
 * A horizontal bar that grows from the left when scrolled into view.
 * Visibility is checked on the outer box: a bar scaled to zero has no area, so it could never be "seen".
 */
export function GrowBar({ width, delay = 0, className = "" }: { width: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <span ref={ref} aria-hidden="true" className="block" style={{ width }}>
      <m.span
        className={`block origin-left ${className}`}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.1, ease: easeOut, delay }}
      />
    </span>
  );
}
