import { Reveal } from "@/components/motion/Reveal";
import Image from "next/image";
import { GrowBar } from "@/components/motion/GrowBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hseStats } from "@/content/compliance";

/** SLB-style split: copy left, full-bleed photo right. */
export function HseSplit() {
  const maxHours = Math.max(...hseStats.map((y) => y.manHours));
  return (
    <section className="texture-contours grid grid-cols-1 border-t border-[#E3EEF4] lg:grid-cols-2 lg:overflow-visible">
      <div className="flex flex-col justify-center px-5 py-14 md:py-24 sm:px-10 lg:py-28 lg:pr-16 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))]">
        <Reveal>
          <p className="eyebrow mb-4 text-blue">HSE &amp; sustainability</p>
          <h2 className="font-display text-[30px] leading-[1.1] font-medium tracking-[-0.015em] sm:text-5xl">
            Safety is our watchword
          </h2>
          <p className="mt-6 max-w-[520px] text-slate">
            Every job starts with the same question: can it be done safely? We run an ISO 9001 quality system, work to
            IRATA standards offshore, invest in Nigerian people and suppliers, and run our vessels to protect the waters
            we work in.
          </p>
        </Reveal>
        <figure className="mt-9 max-w-[520px]">
          <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="text-sm text-slate">Man-hours worked, from TES&rsquo;s HSE statistics</span>
            <span className="inline-flex items-baseline gap-1.5 bg-ink px-2.5 py-1 font-display text-[13px] tracking-[0.06em] text-white uppercase">
              TRIR <strong className="font-medium text-aqua">0</strong> every year
            </span>
          </figcaption>
          <ul className="flex flex-col gap-3.5">
            {hseStats.map((y, i) => (
              <li key={y.year} className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-3">
                <span className="font-display text-lg font-medium">{y.year}</span>
                <span className="flex items-center gap-3">
                  <GrowBar
                    width={`${(y.manHours / maxHours) * 72}%`}
                    delay={i * 0.15}
                    className="block h-7 bg-[linear-gradient(90deg,var(--color-indigo),var(--color-sky))]"
                  />
                  <span className="font-display text-lg whitespace-nowrap tabular-nums">
                    {y.manHours.toLocaleString("en-GB")}
                    <span className="sr-only"> man-hours, TRIR {y.trir}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate">
            TRIR: total recordable incident rate. Zero recordable incidents in each of the last three years.
          </p>
        </figure>
        <div className="mt-10">
          <ButtonLink href="/hse" variant="navy">
            Our HSE commitment
          </ButtonLink>
        </div>
      </div>
      {/* On desktop the photo hangs into the clients section below, with the logo's sky square on its corner. */}
      <div className="relative z-10 min-h-[260px] sm:min-h-[420px] lg:-mb-16 lg:min-h-[600px]">
        <div className="tone absolute inset-0">
          <Image
            src="/images/work/rescue-boat.jpg"
            alt="Rescue boat being lowered from a TES vessel"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <span aria-hidden="true" className="absolute bottom-0 left-0 hidden size-20 bg-sky lg:block" />
      </div>
    </section>
  );
}
