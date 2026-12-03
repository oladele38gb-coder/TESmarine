import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ApproachDiagram } from "@/components/about/ApproachDiagram";
import { CtaBand } from "@/components/home/CtaBand";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { TimelineRail } from "@/components/motion/TimelineRail";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { approach, milestones, story, values } from "@/content/about";
import { fleet } from "@/content/fleet";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "TES Marine and Energy Services is a Lagos-based marine and offshore services company in the CapitalCorp Group, supporting Chevron Nigeria and other operators since 2013.",
};

export default function Page() {
  // Different facts from the homepage strip, all read from the vessel spec sheets in fleet.ts.
  const spec = (label: string) =>
    fleet.map((v) => ({
      v,
      value: v.specs.flatMap((g) => g.rows).find((r) => r.label === label)?.value ?? "",
    }));
  const firstNumber = (s: string) => parseFloat(s.match(/\d+(\.\d+)?/)?.[0] ?? "0");
  const berths = spec("Accommodation").reduce((sum, { value }) => sum + firstNumber(value), 0);
  const deckArea = spec("Clear deck area").reduce((sum, { value }) => sum + firstNumber(value), 0);
  const crane = spec("Deck crane").reduce((best, c) => (firstNumber(c.value) > firstNumber(best.value) ? c : best));

  const figures = [
    {
      value: String(berths),
      label: `Berths offshore across our ${fleet.length} vessels`,
    },
    { value: `${deckArea} m²`, label: "Clear working deck across the fleet" },
    {
      value: `${firstNumber(crane.value)} t`,
      label: `Largest deck crane, on ${crane.v.name}`,
    },
    { value: "5 t", label: "Diver launch and recovery system on every vessel" },
  ];

  return (
    <>
      {/* Intro */}
      <section className="texture-contours bg-mist pt-14 md:pt-24 pb-12 md:pb-16">
        <div className="container-site">
          <p className="eyebrow mb-4 text-blue">About us</p>
          <h1 className="max-w-4xl font-display text-[30px] leading-[1.1] font-medium tracking-[-0.015em] text-ink sm:text-5xl">
            A Nigerian marine and offshore services company, built around its own fleet and its own people
          </h1>
        </div>
      </section>

      {/* Story: copy + photo */}
      <section className="py-12 md:py-20">
        <div className="container-site grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
          <Reveal className="flex flex-col gap-4 text-base text-slate sm:gap-5 sm:text-lg">
            <h2 className="font-display text-[26px] font-medium tracking-[-0.015em] text-ink sm:text-4xl">Our story</h2>
            {story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="text-base">
              Part of the <strong className="font-medium text-ink">{company.group}</strong>.
            </p>
          </Reveal>
          <PhotoFrame className="mr-3 mb-3 sm:mr-6 sm:mb-6">
            <div className="tone relative aspect-[16/10] overflow-hidden lg:aspect-[4/5]">
              <Image
                src="/images/work/installation-crew.jpg"
                alt="TES crew on deck preparing for a dive beside a buoy"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </PhotoFrame>
        </div>
      </section>

      {/* Figures */}
      <section aria-label="TES in numbers" className="border-y border-line bg-white">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {figures.map((f) => (
            <div
              key={f.label}
              className="flex flex-col-reverse border-line px-3 py-6 odd:border-r sm:py-10 lg:border-r lg:px-8 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dt className="mt-2 text-sm text-slate">{f.label}</dt>
              <dd className="font-display text-[30px] font-light text-indigo sm:text-5xl">
                <CountUp value={f.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How we deliver: diagram beside list */}
      <section aria-labelledby="approach-heading" className="bg-mist py-14 md:py-24">
        <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="mx-auto w-full max-w-[280px] sm:max-w-[420px] lg:max-w-[520px]">
            <ApproachDiagram />
          </div>
          <div>
            <p className="eyebrow mb-4 text-blue">How we deliver</p>
            <h2
              id="approach-heading"
              className="font-display text-[26px] font-medium tracking-[-0.015em] text-ink sm:text-4xl"
            >
              Four things we control, so your scope stays on track
            </h2>
            <RevealGroup as="ol" className="mt-10 flex flex-col">
              {approach.map((a, i) => (
                <RevealItem
                  key={a.title}
                  className="flex gap-4 border-t border-line py-5 last:border-b sm:gap-5 sm:py-6"
                >
                  <span className="font-label text-[13px] font-bold tracking-[0.1em] text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink">{a.title}</h3>
                    <p className="mt-1.5 text-slate">{a.body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="py-14 md:py-24">
        <div className="container-site">
          <h2
            id="timeline-heading"
            className="mb-8 sm:mb-12 font-display text-[26px] font-medium tracking-[-0.015em] text-ink sm:text-4xl"
          >
            Milestones
          </h2>
          <TimelineRail>
            <ol className="relative border-l-2 border-transparent pl-8 sm:pl-12">
              {milestones.map((m) => (
                <li key={m.year} className="relative pb-8 last:pb-0 sm:pb-12">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[41px] size-4 rounded-full border-4 border-white bg-orange ring-2 ring-line sm:-left-[57px]"
                  />
                  <h3 className="font-display text-2xl font-light text-indigo sm:text-3xl">{m.year}</h3>
                  <ul className="mt-3 flex max-w-3xl flex-col gap-2 text-ink">
                    {m.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </TimelineRail>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="texture-rings bg-deep py-16 md:py-28 text-white">
        <div className="container-site">
          <p className="eyebrow mb-4 text-aqua">What we stand for</p>
          <h2
            id="values-heading"
            className="max-w-5xl font-display text-[44px] leading-[0.95] font-medium tracking-[-0.025em] sm:text-7xl lg:text-[112px]"
          >
            Safety is our <span className="text-aqua">watchword</span>
          </h2>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-x-10 gap-y-7 sm:mt-20 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
            {values.map((v) => (
              <RevealItem key={v.title}>
                <span aria-hidden="true" className="mb-4 block h-[3px] w-10 bg-orange" />
                <h3 className="font-display text-xl font-medium">{v.title}</h3>
                <p className="mt-2 text-[#DCEBF3]">{v.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-12 text-sm text-[#DCEBF3]">
            From our HSE policy.{" "}
            <Link href="/hse" className="text-aqua underline hover:text-white">
              Read our full HSE commitment
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
