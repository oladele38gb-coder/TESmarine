"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { easeOut } from "./ease";

type Tag = "div" | "ul" | "ol" | "li" | "p" | "span";

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  /** Rise only, no fade: for the hero headline, so it counts as painted straight away. */
  fade?: boolean;
  /** Play on page load instead of when scrolled into view (above-the-fold content). */
  immediate?: boolean;
};

/** Fades and rises 16px into place, once. */
export function Reveal({ children, className, as = "div", delay = 0, fade = true, immediate = false }: RevealProps) {
  const M = m[as] as typeof m.div;
  const from = fade ? { opacity: 0, y: 16 } : { y: 24 };
  const to = fade ? { opacity: 1, y: 0 } : { y: 0 };
  return (
    <M
      className={className}
      initial={from}
      {...(immediate ? { animate: to } : { whileInView: to, viewport })}
      transition={{ duration: 0.7, ease: easeOut, delay }}
    >
      {children}
    </M>
  );
}

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

/** A list whose items reveal one after another when the list scrolls into view. Pair with RevealItem. */
export function RevealGroup({ children, className, as = "ul" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = m[as] as typeof m.ul;
  return (
    <M className={className} variants={group} initial="hidden" whileInView="show" viewport={viewport}>
      {children}
    </M>
  );
}

export function RevealItem({ children, className, as = "li" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = m[as] as typeof m.li;
  return (
    <M className={className} variants={item}>
      {children}
    </M>
  );
}
