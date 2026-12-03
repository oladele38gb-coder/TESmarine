import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Still image for now. When the TES Crystal drone footage arrives, replace the
 * <Image> with a muted, looping <video> (≤4 MB, with this image as its poster).
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-end overflow-hidden bg-ink lg:min-h-[760px]">
      <Image
        src="/images/hero-tes-crystal.jpg"
        alt="TES Crystal at sea"
        fill
        priority
        sizes="100vw"
        className="animate-kenburns object-cover object-[60%_50%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,24,63,0.85)_0%,rgba(20,24,63,0.45)_50%,rgba(20,24,63,0.25)_100%),linear-gradient(90deg,rgba(20,24,63,0.75)_0%,rgba(20,24,63,0.45)_55%,rgba(20,24,63,0.1)_100%)] lg:bg-[linear-gradient(0deg,rgba(20,24,63,0.85)_0%,rgba(20,24,63,0.35)_35%,rgba(20,24,63,0)_65%),linear-gradient(90deg,rgba(20,24,63,0.75)_0%,rgba(20,24,63,0.4)_40%,rgba(20,24,63,0)_62%)]"
      />
      <div className="container-site relative [text-shadow:0_1px_16px_rgba(20,24,63,0.5)] pt-12 pb-28 md:pt-28 md:pb-40 lg:pt-32 lg:pb-44">
        <Reveal immediate as="p" className="eyebrow mb-4 text-[11px] text-aqua sm:mb-6 sm:text-[13px]">
          Time charter · Diving support · Technical support
        </Reveal>
        <Reveal immediate fade={false} delay={0.1}>
          <h1 className="max-w-[820px] lg:max-w-[700px] font-display text-[34px] leading-[1.08] font-medium tracking-[-0.015em] text-white sm:text-[56px] lg:text-[68px]">
            Vessels, divers and rope access crews for Nigeria’s offshore energy sector
          </h1>
        </Reveal>
        <Reveal
          immediate
          as="p"
          delay={0.25}
          className="mt-5 max-w-[600px] lg:max-w-[520px] text-base text-[#DCEBF3] sm:mt-7 sm:text-[19px]"
        >
          Our own vessels, our own dive teams and our own rope access crews: one contractor, accountable for the whole
          job offshore.
        </Reveal>
        <Reveal
          immediate
          delay={0.4}
          className="mt-8 flex flex-col gap-3 [text-shadow:none] sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <ButtonLink href="/contact" className="w-full justify-center sm:w-auto">
            Request a service
          </ButtonLink>
          <ButtonLink href="/services" variant="ghost" className="w-full justify-center sm:w-auto">
            Our services
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
