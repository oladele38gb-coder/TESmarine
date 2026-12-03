"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts a figure up from zero the first time it scrolls into view. The server renders the final value, so it reads
 * correctly without JavaScript. Years (e.g. "2013") are left alone, and so is everything under reduced motion.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+(?:\.(\d+))?)(.*)$/);
    if (!inView || !el || !match) return;
    const target = Number(match[1]);
    const decimals = match[2]?.length ?? 0;
    const suffix = match[3];
    const isYear = target >= 1900 && target <= 2100 && suffix === "";
    if (isYear || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const duration = 1400;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [inView, value]);

  return <span ref={ref}>{value}</span>;
}
