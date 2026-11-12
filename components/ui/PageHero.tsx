// LOCKED primitive. Compact hero for inner pages (services, outlets, promotion,
// about, contacts, and the SEO pages). Sits under the fixed header, so it has its
// own top padding. Royal-blue ground, loud italic title, a cluster of foam bubbles
// and the red / yellow / blue foam stripe along the bottom edge.
// Props are shared with every page: do not change them.
import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode };

// Decorative foam: fixed positions (no randomness, so server and client match).
const BUBBLES = [
  { cx: 78, cy: 34, r: 15, fill: "rgb(255 255 255 / 0.16)" },
  { cx: 90, cy: 58, r: 9, fill: "rgb(255 255 255 / 0.22)" },
  { cx: 70, cy: 66, r: 6, fill: "var(--color-rain-red)" },
  { cx: 96, cy: 22, r: 5, fill: "var(--color-rain-yellow)" },
  { cx: 85, cy: 84, r: 4, fill: "var(--color-rain-blue)" },
  { cx: 62, cy: 18, r: 3.2, fill: "rgb(255 255 255 / 0.5)" },
  { cx: 99, cy: 76, r: 2.4, fill: "rgb(255 255 255 / 0.45)" },
];

export function PageHero({ eyebrow, title, intro, children }: Props) {
  return (
    <section className="ground-blue relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-[70%] md:w-[52%]"
      >
        {BUBBLES.map((b, i) => (
          <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} />
        ))}
        <circle cx="78" cy="34" r="15" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.5" />
        <circle cx="90" cy="58" r="9" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.5" />
      </svg>
      <div
        aria-hidden
        className="speed-lines pointer-events-none absolute -left-6 bottom-16 h-20 w-40 opacity-30 md:bottom-24 md:w-64"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {eyebrow && (
          <p className="mb-5 inline-flex -skew-x-6 items-center rounded-md bg-sun px-3 py-1 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-ink">
            <span className="skew-x-6">{eyebrow}</span>
          </p>
        )}
        <h1 className="max-w-4xl text-6xl sm:text-7xl md:text-8xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-white/90 md:text-xl">{intro}</p>}
        {children}
      </div>
      <div aria-hidden className="rainbow-bands absolute inset-x-0 bottom-0 h-2.5" />
    </section>
  );
}
