import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Which way the offset block sits. */
  side?: "right" | "left";
  className?: string;
};

/**
 * Layers a photo over an offset sky-blue block (the square from the logo icon) so it reads as
 * sitting on the page rather than printed flat on it. The offset stays inside the container gutter.
 */
export function PhotoFrame({ children, side = "right", className = "" }: Props) {
  const offset =
    side === "right"
      ? "translate-x-3 translate-y-3 sm:translate-x-6 sm:translate-y-6"
      : "-translate-x-3 translate-y-3 sm:-translate-x-6 sm:translate-y-6";
  return (
    <div className={`relative isolate ${className}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 bg-sky ${offset}`} />
      <span
        aria-hidden="true"
        className={`absolute -z-10 size-3 bg-orange sm:size-4 ${side === "right" ? "-right-6 -bottom-6 sm:-right-10 sm:-bottom-10" : "-bottom-6 -left-6 sm:-bottom-10 sm:-left-10"} hidden sm:block`}
      />
      {children}
    </div>
  );
}
