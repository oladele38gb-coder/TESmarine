import Link from "next/link";
import { DrawOnView } from "@/components/motion/DrawOnView";
import { fleet, type Vessel } from "@/content/fleet";

/**
 * The three vessels as schematic side profiles, drawn to scale by length overall.
 * Shapes are a generic utility/diving-support layout (forward accommodation, open aft deck, crane, stern LARS),
 * not the vessels' actual general arrangements; only the lengths are true. Labelled as schematic on the page.
 */

const fact = (v: Vessel, label: string) =>
  [...v.keyFacts, ...v.specs.flatMap((g) => g.rows)].find((r) => r.label === label)?.value ?? "";
const num = (s: string) => parseFloat(s.match(/\d+(\.\d+)?/)?.[0] ?? "0");

const S = 10; // px per metre in the SVG's own units

function Profile({
  length,
  decks,
  crane,
}: {
  length: number;
  decks: number;
  crane: "knuckle" | "telescopic" | "fixed";
}) {
  const L = length * S;
  const hull = 4.2 * S; // freeboard + hull depth shown
  const deck = 2.6 * S; // one superstructure deck
  const top = decks * deck + 2.4 * S; // superstructure + wheelhouse
  const pad = 6;
  const height = hull + top + 3 * S + pad * 2;
  const deckY = top + 3 * S + pad; // main deck line
  const keelY = deckY + hull;
  const wl = deckY + hull * 0.55;

  const supFrom = L * 0.56;
  const supTo = L * 0.86;
  const hullPath = [
    `M ${pad} ${deckY}`,
    `L ${pad + L * 0.84} ${deckY}`,
    `L ${pad + L} ${deckY - 0.9 * S}`, // sheer up to the bow
    `L ${pad + L - 0.6 * S} ${deckY + hull * 0.45}`,
    `Q ${pad + L - 2.2 * S} ${keelY} ${pad + L * 0.86} ${keelY}`,
    `L ${pad + 1.6 * S} ${keelY}`,
    `Q ${pad} ${keelY} ${pad} ${deckY + hull * 0.55}`,
    "Z",
  ].join(" ");

  const levels = Array.from({ length: decks }, (_, i) => {
    const inset = i * 0.6 * S;
    const y = deckY - (i + 1) * deck;
    return { x: pad + supFrom + inset, w: supTo - supFrom - inset * 2, y };
  });
  const bridgeY = deckY - decks * deck - 2.4 * S;
  const bridgeX = pad + supFrom + L * 0.06;
  const bridgeW = (supTo - supFrom) * 0.62;

  const craneX = pad + supFrom - 2 * S;
  const boom =
    crane === "knuckle"
      ? `M ${craneX} ${deckY - 3 * S} L ${craneX - 4 * S} ${deckY - 6.5 * S} L ${craneX - 8 * S} ${deckY - 4 * S}`
      : crane === "telescopic"
        ? `M ${craneX} ${deckY - 3 * S} L ${craneX - 14 * S} ${deckY - 9 * S}`
        : `M ${craneX} ${deckY - 3 * S} L ${craneX - 10 * S} ${deckY - 7 * S}`;

  return (
    <svg
      viewBox={`0 0 ${L + pad * 2} ${height}`}
      className="block h-auto w-full overflow-visible"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinejoin="round"
    >
      {/* waterline */}
      <line x1={-20} x2={L + pad * 2 + 20} y1={wl} y2={wl} strokeDasharray="6 5" className="text-sky" />
      <path d={hullPath} pathLength={1} className="fill-white/5" />
      {/* rubbing strake */}
      <line x1={pad} x2={pad + L * 0.9} y1={deckY + 0.9 * S} y2={deckY + 0.9 * S} strokeOpacity={0.5} pathLength={1} />
      {levels.map((l, i) => (
        <g key={i}>
          <rect x={l.x} y={l.y} width={l.w} height={deck} pathLength={1} />
          {Array.from({ length: Math.floor(l.w / (2.2 * S)) }, (_, k) => (
            <rect
              key={k}
              x={l.x + 1 * S + k * 2.2 * S}
              y={l.y + 0.8 * S}
              width={1.1 * S}
              height={0.8 * S}
              strokeOpacity={0.6}
            />
          ))}
        </g>
      ))}
      {/* wheelhouse with wraparound windows */}
      <rect x={bridgeX} y={bridgeY} width={bridgeW} height={2.4 * S} pathLength={1} />
      <line
        x1={bridgeX + 0.5 * S}
        x2={bridgeX + bridgeW - 0.5 * S}
        y1={bridgeY + 0.9 * S}
        y2={bridgeY + 0.9 * S}
        strokeWidth={4}
        strokeOpacity={0.55}
        pathLength={1}
      />
      {/* mast */}
      <path
        d={`M ${bridgeX + bridgeW * 0.6} ${bridgeY} L ${bridgeX + bridgeW * 0.6} ${bridgeY - 3 * S} M ${bridgeX + bridgeW * 0.6 - 1.2 * S} ${bridgeY - 2 * S} L ${bridgeX + bridgeW * 0.6 + 1.2 * S} ${bridgeY - 2 * S}`}
        pathLength={1}
      />
      {/* deck crane: pedestal and boom */}
      <path d={`M ${craneX} ${deckY} L ${craneX} ${deckY - 3 * S}`} strokeWidth={2.4} pathLength={1} />
      <path d={boom} strokeWidth={2} className="text-aqua" pathLength={1} />
      {/* stern LARS A-frame */}
      <path
        d={`M ${pad + 0.6 * S} ${deckY} L ${pad + 1.6 * S} ${deckY - 4 * S} L ${pad + 2.8 * S} ${deckY}`}
        strokeWidth={1.8}
        pathLength={1}
      />
      {/* bulwark along the open deck */}
      <line x1={pad} x2={pad + supFrom} y1={deckY - 1 * S} y2={deckY - 1 * S} strokeOpacity={0.45} pathLength={1} />
    </svg>
  );
}

const shapes: Record<string, { decks: number; crane: "knuckle" | "telescopic" | "fixed" }> = {
  "tes-smyrna": { decks: 2, crane: "fixed" },
  "tes-crystal": { decks: 2, crane: "telescopic" },
  "tes-grace": { decks: 1, crane: "knuckle" },
};

export function FleetToScale({ compact = false }: { compact?: boolean }) {
  const vessels = [...fleet]
    .map((v) => ({ v, length: num(fact(v, "Length overall")) }))
    .sort((a, b) => b.length - a.length);
  const longest = vessels[0].length;
  const ruler = Math.ceil(longest / 10) * 10;

  if (compact) {
    // One row on a shared waterline, longest first; widths are proportional to length, so the row stays to scale.
    const total = vessels.reduce((sum, { length }) => sum + length, 0);
    return (
      <div className="text-white lg:self-center">
        <ul className="flex items-end justify-between">
          {vessels.map(({ v, length }, i) => (
            <li key={v.slug} style={{ width: `${(length / total) * 90}%` }}>
              <DrawOnView delay={i * 0.25}>
                <Profile length={length} {...(shapes[v.slug] ?? { decks: 2, crane: "fixed" })} />
              </DrawOnView>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex justify-between border-t border-white/30 pt-3">
          {vessels.map(({ v, length }) => (
            <li key={v.slug} style={{ width: `${(length / total) * 90}%` }}>
              <Link
                href={`/fleet/${v.slug}`}
                className="block font-display text-[13px] font-medium tracking-[0.04em] text-white uppercase no-underline hover:text-aqua sm:text-base"
              >
                {v.name}
              </Link>
              <span className="text-xs text-[#C9DCEA] sm:text-sm">{length} m</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-[#C9DCEA]">Schematic profiles, drawn to the same scale by length overall</p>
      </div>
    );
  }

  return (
    <div className="max-w-[880px] text-white">
      <ul className="flex flex-col gap-10 sm:gap-14">
        {vessels.map(({ v, length }) => (
          <li key={v.slug} className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
            <div className="sm:pb-2">
              <Link
                href={`/fleet/${v.slug}`}
                className="font-display text-xl font-medium tracking-[0.04em] text-white uppercase no-underline hover:text-aqua"
              >
                {v.name}
              </Link>
              <p className="mt-1 text-sm text-[#C9DCEA]">
                {length} m · {fact(v, "Accommodation")}
              </p>
            </div>
            <DrawOnView className="block" delay={0.1}>
              <div style={{ width: `${(length / ruler) * 100}%` }}>
                <Profile length={length} {...(shapes[v.slug] ?? { decks: 2, crane: "fixed" })} />
              </div>
            </DrawOnView>
          </li>
        ))}
      </ul>
      {/* scale bar */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
        <p className="mb-2 text-xs text-[#C9DCEA] sm:mb-0 sm:self-center">Schematic profiles, to scale by length</p>
        <div className="relative h-6 border-t border-white/50">
          {Array.from({ length: ruler / 10 + 1 }, (_, i) => (
            <span
              key={i}
              className="absolute top-0 -translate-x-1/2 pt-1.5 text-[11px] text-[#C9DCEA] tabular-nums before:absolute before:top-0 before:left-1/2 before:h-1.5 before:border-l before:border-white/50"
              style={{ left: `${(i * 10 * 100) / ruler}%` }}
            >
              {i * 10} m
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
