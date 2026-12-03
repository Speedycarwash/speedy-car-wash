// The app benefits as a "bento" board: the strongest offers get big colourful tiles, the rest
// stay compact. Tiles are picked by position, so the benefit lists in every language must keep
// the same order.
import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  CalendarCheck,
  Cake,
  ChevronRight,
  Coins,
  Gift,
  Percent,
  Store,
  Target,
  Ticket,
  Trophy,
  Users,
  Wallet,
  Disc3,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export type Benefit = { title: string; text: string; chips?: "points" | "cashback" };
export type Tier = { name: string; points: string; cashback: string | null; spin: boolean };
export type Highlights = {
  free: string; // giant word on the free-wash tile
  freeTag: string; // sticker above it
  upTo: string; // "up to", before the top cash back rate
  each: string; // under the RM5 referral figure
};

const ICONS: LucideIcon[] = [
  Gift, Wallet, Users, Percent, Coins, Ticket, Cake, Target, Banknote, CalendarCheck, Trophy, Disc3, Store,
];

const FREE = 0;
const REFERRAL = 2;
const POINTS = 4;
const CASHBACK = 8;
const TIER = 10;
const SPIN = 11;

const SPANS: Record<number, string> = {
  [FREE]: "sm:col-span-2 lg:row-span-2",
  [POINTS]: "sm:col-span-2",
  [CASHBACK]: "sm:col-span-2",
  [TIER]: "sm:col-span-2",
  [SPIN]: "sm:col-span-2",
};

const SKINS: Record<number, string> = {
  [FREE]: "bg-sun text-brand-ink",
  [REFERRAL]: "bg-rain-red text-white",
  [POINTS]: "bg-brand text-white",
  [CASHBACK]: "bg-brand-deep text-white",
  [TIER]: "bg-sun-soft text-brand-ink",
  [SPIN]: "bg-brand-ink text-white",
};

// Icon circles of the compact tiles take turns in the three brand colours.
const ACCENTS = ["bg-sun text-brand-ink", "bg-brand text-white", "bg-rain-red text-white"];
const BARS = ["bg-rain-red", "bg-sun", "bg-brand"];

// Bar heights follow the points earned per RM1.
const barHeight = (points: string) => `${1.75 + Number(points) * 2.25}rem`;

export function BenefitGrid({
  benefits,
  tiers,
  highlights: h,
  pointsFmt,
}: {
  benefits: readonly Benefit[];
  tiers: Tier[];
  highlights: Highlights;
  pointsFmt: (p: string) => string;
}) {
  const topCashback = tiers[tiers.length - 1].cashback;
  let compact = 0;

  return (
    <Reveal
      as="ul"
      stagger={0.05}
      className="grid list-none grid-flow-row-dense gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
    >
      {benefits.map((b, i) => {
        const Icon = ICONS[i];
        const skin = SKINS[i];
        const n = skin ? 0 : compact++;
        return (
          <li key={b.title} data-reveal className={SPANS[i] ?? ""}>
            <div
              className={`group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) p-6 shadow-card transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                skin ?? "border border-brand-line bg-white text-brand-ink"
              }`}
            >
              {!skin && <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${BARS[n % 3]}`} />}

              {/* Oversized watermark icon, for depth */}
              <Icon
                aria-hidden
                className={`pointer-events-none absolute -bottom-6 -right-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none ${
                  i === FREE ? "size-64 opacity-15" : "size-32 opacity-[0.08]"
                } ${i === SPIN ? "hidden" : ""}`}
              />

              {i === SPIN && (
                <span
                  aria-hidden
                  className="absolute -right-10 -top-10 size-40 rounded-full border-[6px] border-white motion-safe:animate-[spin_14s_linear_infinite] sm:-right-8 sm:top-1/2 sm:-mt-24 sm:size-48"
                  style={{
                    background:
                      "conic-gradient(var(--color-rain-red) 0 60deg, var(--color-sun) 0 120deg, var(--color-rain-blue) 0 180deg, var(--color-rain-red) 0 240deg, var(--color-sun) 0 300deg, var(--color-rain-blue) 0)",
                  }}
                >
                  <span className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-brand-ink bg-white" />
                </span>
              )}

              <span
                className={`relative inline-flex size-14 items-center justify-center rounded-2xl -rotate-6 transition-transform duration-200 group-hover:rotate-0 motion-reduce:transition-none ${
                  skin
                    ? i === FREE || i === TIER
                      ? "bg-brand-ink text-sun"
                      : "bg-sun text-brand-ink"
                    : ACCENTS[n % 3]
                }`}
              >
                <Icon aria-hidden className="size-7" />
              </span>

              {i === FREE && (
                <div className="relative mt-6 lg:mt-auto">
                  <span className="inline-block -rotate-2 rounded-lg bg-rain-red px-3 py-1 text-sm font-extrabold uppercase tracking-wider text-white">
                    {h.freeTag}
                  </span>
                  <p
                    aria-hidden
                    className="mt-3 font-display text-7xl font-black italic uppercase leading-[0.9] sm:text-8xl"
                  >
                    {h.free}
                  </p>
                </div>
              )}
              {i === REFERRAL && (
                <p className="relative mt-4 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-black italic leading-none text-sun">RM5</span>
                  <span className="text-sm font-bold">{h.each}</span>
                </p>
              )}
              {i === CASHBACK && (
                <p className="relative mt-4 flex items-baseline gap-3">
                  <span className="text-sm font-bold uppercase tracking-wider">{h.upTo}</span>
                  <span className="font-display text-7xl font-black italic leading-none text-sun">
                    {topCashback}
                  </span>
                </p>
              )}

              <h3
                className={`relative mt-4 leading-none ${i === FREE ? "text-4xl sm:text-5xl" : "text-3xl"} ${
                  i === SPIN ? "sm:pr-40" : ""
                }`}
              >
                {b.title}
              </h3>
              <p
                className={`relative mt-2 ${i === FREE ? "max-w-[34ch] text-lg font-semibold" : "text-base"} ${
                  skin ? "" : "text-muted"
                } ${i === SPIN ? "max-w-[42ch] sm:pr-44" : ""}`}
              >
                {b.text}
              </p>

              {b.chips === "points" && (
                <ul className="relative mt-auto grid list-none grid-cols-4 items-end gap-2 pt-5 text-center">
                  {tiers.map((t) => (
                    <li key={t.name}>
                      <span className="sr-only">
                        {t.name}: {pointsFmt(t.points)}
                      </span>
                      <span aria-hidden className="block">
                        <span
                          className={`flex items-start justify-center rounded-t-xl pt-1 font-display text-2xl font-black italic ${
                            t.name === "Platinum" ? "bg-sun text-brand-ink" : "bg-white/20 text-white"
                          }`}
                          style={{ height: barHeight(t.points) }}
                        >
                          {t.points}
                        </span>
                        <span className="mt-1 block text-xs font-bold">{t.name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {b.chips === "cashback" && (
                <ul className="relative mt-auto flex list-none flex-wrap gap-2 pt-4">
                  {tiers
                    .filter((t) => t.cashback)
                    .map((t) => (
                      <li key={t.name} className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">
                        {t.name}: {t.cashback}
                      </li>
                    ))}
                </ul>
              )}
              {i === TIER && (
                <ol className="relative mt-auto flex list-none flex-wrap items-center gap-1 pt-4">
                  {tiers.map((t, k) => (
                    <li key={t.name} className="flex items-center gap-1">
                      {k > 0 && <ChevronRight aria-hidden className="size-4 text-rain-red" />}
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-extrabold ${
                          k === tiers.length - 1 ? "bg-brand-ink text-sun" : "bg-white"
                        }`}
                      >
                        {t.name}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}
