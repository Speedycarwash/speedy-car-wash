// LOCKED primitive. Compact hero for inner pages (services, outlets, promotion,
// about, contacts). Sits under the fixed transparent header, so it has its own
// top padding. The home page builds its own larger hero.
import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode };

export function PageHero({ eyebrow, title, intro, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand-deep pb-14 pt-28 text-white md:pb-20 md:pt-36">
      <div
        aria-hidden
        className="speed-lines pointer-events-none absolute -left-10 top-1/2 h-24 w-48 -translate-y-1/2 opacity-30 md:w-72"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-sun">{eyebrow}</p>
        )}
        <h1 className="text-5xl sm:text-6xl md:text-7xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
