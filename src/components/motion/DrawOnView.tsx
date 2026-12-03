"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Line drawings that trace themselves in when scrolled into view. Any SVG shape inside with `pathLength={1}` is
 * drawn by the CSS in globals.css (.draw-ready / .draw-in). Until JavaScript runs the drawing is shown complete,
 * so it never goes missing; reduced motion shows it complete straight away.
 */
export function DrawOnView({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "ready" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("ready");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Next frame, so the hidden state paints before the transition starts.
          requestAnimationFrame(() => setState("in"));
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = state === "ready" ? "draw-ready" : state === "in" ? "draw-in" : "";
  return (
    <div ref={ref} className={`${cls} ${className}`} style={{ "--draw-delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
