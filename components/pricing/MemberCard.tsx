"use client";
// One member price, styled as a tear-off ticket stub: item on the left, a perforated
// divider with punched notches, then the struck normal price and the big member price.
// A tilted yellow "Save RMx" stamp sits on the corner. Fades up via <Reveal>
// (data-reveal on the root); the member price pops in (transform only).
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type Props = { item: string; normalPrice: string; memberPrice: string };

const num = (s: string): number | null => {
  const m = s.match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

// Punched notches: quarter-circles cut out of the two corners at the perforation.
const NOTCH_MAIN =
  "[mask:radial-gradient(circle_11px_at_100%_0,#0000_97%,#000),radial-gradient(circle_11px_at_100%_100%,#0000_97%,#000)] [mask-composite:intersect]";
const NOTCH_STUB =
  "[mask:radial-gradient(circle_11px_at_0_0,#0000_97%,#000),radial-gradient(circle_11px_at_0_100%,#0000_97%,#000)] [mask-composite:intersect]";

export function MemberCard({ item, normalPrice, memberPrice }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();

  const normal = num(normalPrice);
  const member = num(memberPrice);
  const save =
    normal !== null && member !== null && normal > member
      ? Math.round((normal - member) * 100) / 100
      : null;

  useGSAP(
    () => {
      const el = ref.current?.querySelector<HTMLElement>("[data-pop]");
      if (!el || prefersReducedMotion()) return;
      gsap.from(el, {
        scale: 0.8,
        duration: 0.55,
        delay: 0.15,
        ease: "back.out(2.2)",
        transformOrigin: "left center",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <article ref={ref} data-reveal className="relative">
      <div className="flex drop-shadow-[0_14px_16px_rgb(6_12_29/0.35)]">
        <div
          className={`${NOTCH_MAIN} paper-grain flex min-w-0 flex-1 flex-col justify-center rounded-l-(--radius-card) bg-paper py-5 pl-5 pr-4 text-brand-ink sm:pl-6`}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{tr(lang, "Member ticket")}</p>
          <h3 className="mt-1 font-sans text-xl font-bold not-italic leading-snug tracking-normal sm:text-2xl">
            {item}
          </h3>
        </div>
        <div
          aria-hidden
          className="w-0 self-stretch border-l-[3px] border-dashed border-brand-ink/35 bg-paper"
        />
        <div
          className={`${NOTCH_STUB} paper-grain flex w-[9.5rem] shrink-0 flex-col items-start justify-center rounded-r-(--radius-card) bg-paper py-5 pl-4 pr-4 text-brand-ink sm:w-44 sm:pl-5`}
        >
          <p className="text-sm text-muted">
            <span className="sr-only">{tr(lang, "Normal price")} </span>
            <s className="num decoration-rain-red decoration-2">{normalPrice}</s>
          </p>
          <p className="num font-display text-5xl font-black italic leading-none text-brand sm:text-6xl">
            <span className="sr-only">{tr(lang, "Member price")} </span>
            <span data-pop className="inline-block">
              {memberPrice}
            </span>
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-muted" aria-hidden>
            {tr(lang, "Member price")}
          </p>
        </div>
      </div>
      {save !== null && (
        <span className="num absolute -top-3 right-[10.5rem] -rotate-6 sm:right-48 rounded-md border-2 border-brand-ink bg-sun px-2.5 py-1 text-sm font-extrabold uppercase tracking-wide text-brand-ink shadow-[0_3px_0_var(--color-brand-ink)]">
          {tr(lang, "Save RM{amount}", { amount: save })}
        </span>
      )}
    </article>
  );
}
