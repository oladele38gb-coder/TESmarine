import Image from "next/image";
import Link from "next/link";
import { services, type Service } from "@/content/services";

/**
 * Tall photo card; the summary slides up on hover or keyboard focus (Baker Hughes style).
 * On touch devices (no hover) the summary is always shown.
 * Depth: a large faint index number, a gentle lift with shadow, and an orange rule that runs the full width on hover.
 */
export function ServiceCard({ service: s, sizes }: { service: Service; sizes: string }) {
  const index = String(services.indexOf(s) + 1).padStart(2, "0");
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group relative block h-[340px] overflow-hidden rounded-[2px] text-white no-underline shadow-[0_2px_8px_rgba(20,24,63,0.08)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(20,24,63,0.28)] focus-visible:-translate-y-1.5 sm:h-[420px] lg:h-[500px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="tone absolute inset-0 block">
        <Image
          src={s.image.src}
          alt={s.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06] motion-reduce:transition-none"
        />
        {s.hoverImage && (
          // Second photo crossfades in on hover or keyboard focus; touch devices keep the first.
          <Image
            src={s.hoverImage.src}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-[opacity,scale] duration-700 group-hover:scale-[1.06] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          />
        )}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,63,0.35)_0%,rgba(20,24,63,0)_28%,rgba(20,24,63,0)_38%,rgba(20,24,63,0.95)_100%)] transition-opacity duration-500"
      />
      <span
        aria-hidden="true"
        className="absolute top-4 left-5 font-display text-[56px] leading-none font-light text-white/35 sm:top-5 sm:left-7 sm:text-[72px]"
      >
        {index}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <span className="mb-4.5 block h-[3px] w-10 bg-orange transition-[width] duration-400 group-hover:w-18" />
        <span className="block font-display text-[22px] leading-[1.15] font-medium sm:text-[26px]">{s.title}</span>
        <span className="grid grid-rows-[1fr] opacity-100 transition-all duration-450 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
          <span className="overflow-hidden">
            <span className="block pt-3.5 text-[15px] leading-[1.55] text-[#DCEBF3]">{s.summary}</span>
            <span className="block pt-3.5 font-display text-[13px] tracking-[0.08em] text-orange uppercase">
              Explore →
            </span>
          </span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </Link>
  );
}
