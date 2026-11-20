"use client";
// Stat row with count-up on scroll. Server markup already shows the final numbers,
// so no-JS and reduced-motion visitors see the real values immediately.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "@/components/ui/Reveal";

export type AboutStat = {
  label: string;
  /** Number that counts up. */
  count?: number;
  /** Where the count-up starts. */
  from?: number;
  /** Static text value (used when there is no number to count). */
  text?: string;
  detail?: string;
};

export function AboutStats({ stats }: { stats: AboutStat[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const from = Number(el.dataset.from ?? 0);
        if (!Number.isFinite(to)) return;
        const state = { v: from };
        el.textContent = String(from);
        gsap.to(state, {
          v: to,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(state.v));
          },
          onComplete: () => {
            el.textContent = String(to);
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref}>
      {/* Type on space, not cards: big ink numerals split by dashed lane lines (sits on the sun ground). */}
      <Reveal
        as="ul"
        className="grid list-none grid-cols-2 gap-y-2 text-brand-ink lg:grid-cols-4 [&>li]:border-t-[3px] [&>li]:border-dashed [&>li]:border-brand-ink/40 lg:[&>li]:border-l-[3px] lg:[&>li]:border-t-0 lg:[&>li:first-child]:border-l-0"
      >
        {stats.map((s) => (
          <li key={s.label} data-reveal className="py-5 pr-3 lg:px-6 lg:py-2 lg:first:pl-0">
            <div className="num font-display text-6xl font-black italic leading-none sm:text-7xl">
              {s.count !== undefined ? (
                <span data-count={s.count} data-from={s.from ?? 0}>
                  {s.count}
                </span>
              ) : (
                <span className="block text-4xl leading-[0.95] sm:text-5xl">{s.text}</span>
              )}
            </div>
            <p className="mt-3 text-base font-extrabold uppercase tracking-[0.1em]">{s.label}</p>
            {s.detail && <p className="mt-1 text-base">{s.detail}</p>}
          </li>
        ))}
      </Reveal>
    </div>
  );
}
