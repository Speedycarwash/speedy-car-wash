"use client";
// One member-price card. Fades up via <Reveal> (data-reveal on the root) and the
// member price does a small scale pop when the card enters. Transform only.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = { item: string; normalPrice: string; memberPrice: string };

const num = (s: string): number | null => {
  const m = s.match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

export function MemberCard({ item, normalPrice, memberPrice }: Props) {
  const ref = useRef<HTMLElement>(null);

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
    <article
      ref={ref}
      data-reveal
      className="flex flex-col rounded-(--radius-card) bg-foam p-5 shadow-card ring-1 ring-brand-line"
    >
      <h3 className="font-sans text-lg font-semibold not-italic leading-snug tracking-normal">
        {item}
      </h3>
      <p className="mt-3 text-sm text-muted">
        <span className="sr-only">Normal price </span>
        <s className="tabular-nums">{normalPrice}</s>
      </p>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="font-display text-5xl font-extrabold italic leading-none tabular-nums text-brand">
          <span className="sr-only">Member price </span>
          <span data-pop className="inline-block">
            {memberPrice}
          </span>
        </p>
        {save !== null && (
          <span className="rounded-full bg-sun px-3 py-1 text-sm font-bold tabular-nums text-brand-ink">
            Save RM{save}
          </span>
        )}
      </div>
    </article>
  );
}
