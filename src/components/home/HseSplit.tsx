import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hseStats } from "@/content/compliance";

/** SLB-style split: copy left, full-bleed photo right. */
export function HseSplit() {
  return (
    <section className="grid grid-cols-1 border-y border-[#E3EEF4] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-14 md:py-24 sm:px-10 lg:py-28 lg:pr-16 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))]">
        <p className="eyebrow mb-4 text-blue">HSE &amp; sustainability</p>
        <h2 className="font-display text-[30px] leading-[1.1] font-light sm:text-5xl">Safety is our watchword</h2>
        <p className="mt-6 max-w-[520px] text-slate">
          Every job starts with the same question: can it be done safely? We run an ISO 9001 quality system, work to
          IRATA standards offshore, invest in Nigerian people and suppliers, and run our vessels to protect the waters
          we work in.
        </p>
        <table className="mt-8 w-full max-w-[520px] border-collapse text-left">
          <caption className="mb-3 text-left text-sm text-slate">
            Our safety record, from TES&rsquo;s HSE statistics
          </caption>
          <thead>
            <tr className="border-b border-line font-label text-[12px] tracking-[0.12em] text-slate uppercase">
              <th scope="col" className="py-2 pr-4 font-bold">Year</th>
              <th scope="col" className="py-2 pr-4 text-right font-bold">Man-hours</th>
              <th scope="col" className="py-2 text-right font-bold">TRIR</th>
            </tr>
          </thead>
          <tbody>
            {hseStats.map((y) => (
              <tr key={y.year} className="border-b border-line">
                <th scope="row" className="py-3 pr-4 font-display text-lg font-medium">{y.year}</th>
                <td className="py-3 pr-4 text-right font-display text-lg tabular-nums">
                  {y.manHours.toLocaleString("en-GB")}
                </td>
                <td className="py-3 text-right font-display text-2xl font-medium text-indigo">{y.trir}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 max-w-[520px] text-sm text-slate">
          TRIR: total recordable incident rate. Zero recordable incidents in each of the last three years.
        </p>
        <div className="mt-10">
          <ButtonLink href="/hse" variant="navy">
            Our HSE commitment
          </ButtonLink>
        </div>
      </div>
      <div className="relative min-h-[260px] sm:min-h-[420px] lg:min-h-[560px]">
        <Image
          src="/images/work/rescue-boat.jpg"
          alt="Rescue boat being lowered from a TES vessel"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
