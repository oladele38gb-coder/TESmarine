import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Image from "next/image";
import Link from "next/link";
import { FleetToScale } from "@/components/fleet/FleetToScale";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fleet } from "@/content/fleet";

export function FleetTeaser() {
  return (
    <section className="py-16 md:py-30">
      <div className="container-site">
        <SectionHeader
          eyebrow="Our fleet"
          title="Owned, crewed and ready to charter"
          link={{ label: "Full fleet specs", href: "/fleet" }}
        />

        <div className="texture-rings bg-deep mb-10 grid grid-cols-1 gap-8 px-5 py-8 sm:mb-14 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16 lg:px-14 lg:py-14">
          <Reveal className="text-white lg:self-center">
            <p className="eyebrow mb-3 text-aqua">Side by side</p>
            <p className="font-display text-[26px] leading-[1.1] font-medium tracking-[-0.015em] sm:text-4xl">
              Three vessels, to scale
            </p>
            <p className="mt-4 max-w-sm text-[#C9DCEA]">
              From 34 m TES Grace, drawing 2.3 m at most, to 49.5 m TES Crystal with its 15.4 t crane. Every vessel
              carries four-point mooring and a 5 t diver launch and recovery system.
            </p>
          </Reveal>
          <FleetToScale compact />
        </div>

        <RevealGroup className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-2 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden md:grid-cols-3 md:gap-6">
          {fleet.map((v) => {
            const loa = v.keyFacts.find((f) => f.label === "Length overall")?.value;
            return (
              <RevealItem key={v.slug} className="w-[84%] shrink-0 snap-start md:w-auto">
                <Link
                  href={`/fleet/${v.slug}`}
                  className="group block h-full bg-white text-ink no-underline shadow-[0_1px_0_var(--color-line)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(20,24,63,0.16)] focus-visible:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative h-[220px] overflow-hidden sm:h-[280px]">
                    <Image
                      src={v.image.src}
                      alt={v.image.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 85vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    {loa && (
                      <span className="absolute top-0 left-0 bg-sky px-3 py-1.5 font-display text-sm font-medium tracking-[0.06em] text-ink">
                        {loa}
                      </span>
                    )}
                  </div>
                  <div className="relative pt-4 pb-5 sm:pt-6 sm:pb-6">
                    <h3 className="font-display text-[22px] font-medium tracking-[0.02em] uppercase sm:text-[26px]">
                      {v.name}
                    </h3>
                    <p className="mt-1.5 mb-4 text-slate">{v.headline}</p>
                    <span className="font-display text-[13px] font-medium tracking-[0.06em] text-blue uppercase group-hover:text-indigo">
                      View specs →
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                    />
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
