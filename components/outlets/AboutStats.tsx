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
      <Reveal as="ul" className="grid list-none grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <li
            key={s.label}
            data-reveal
            className="rounded-(--radius-card) bg-white p-5 text-center shadow-card"
          >
            <div className="font-display text-4xl font-extrabold italic leading-tight text-brand sm:text-5xl">
              {s.count !== undefined ? (
                <span data-count={s.count} data-from={s.from ?? 0}>
                  {s.count}
                </span>
              ) : (
                <span className="text-3xl sm:text-4xl">{s.text}</span>
              )}
            </div>
            <p className="mt-2 text-base font-bold text-brand-ink">{s.label}</p>
            {s.detail && <p className="mt-1 text-sm text-muted">{s.detail}</p>}
          </li>
        ))}
      </Reveal>
    </div>
  );
}
