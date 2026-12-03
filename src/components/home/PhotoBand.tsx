import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Full-bleed photo band with one oversized line. Breaks the run of contained sections.
 * The photo drifts slightly slower than the page (parallax); the text rises in once.
 */
export function PhotoBand() {
  return (
    <section
      aria-label="Our people and equipment"
      className="relative flex min-h-[420px] items-end overflow-hidden bg-ink sm:min-h-[520px] lg:min-h-[640px]"
    >
      <Parallax className="tone absolute inset-0" amount={12}>
        <Image
          src="/images/work/dive-station.jpg"
          alt="TES dive station rigged on deck, ready for diving operations"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,24,63,0.92)_0%,rgba(20,24,63,0.5)_45%,rgba(20,24,63,0.1)_100%)]"
      />
      <Reveal className="container-site relative pt-24 pb-14 sm:pb-20 lg:pb-24">
        <span aria-hidden="true" className="mb-6 block h-[3px] w-14 bg-orange" />
        <p className="max-w-5xl font-display text-[36px] leading-[1] font-medium tracking-[-0.025em] text-white sm:text-6xl lg:text-[88px]">
          Our own crews. Our own vessels. <span className="text-aqua">Offshore since 2013.</span>
        </p>
        <p className="mt-5 max-w-xl text-[#DCEBF3] sm:mt-7 sm:text-lg">
          Three TES-owned vessels, with TES dive and rope access teams on board. One company answers for the work.
        </p>
      </Reveal>
    </section>
  );
}
