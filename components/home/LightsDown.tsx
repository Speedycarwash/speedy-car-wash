"use client";
// Station 3, Lights down. Authored silence before the peak: near-black ground,
// one line, and three tunnel lamps (red, yellow, blue) that switch on one by one
// as you scroll. Not dead scroll: it is the breath before the foam.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

const LAMPS = ["bg-rain-red", "bg-rain-yellow", "bg-rain-blue"];

export function LightsDown() {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-lamp]",
        { opacity: 0.12, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.3,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom 70%", scrub: 0.3 },
        },
      );
      gsap.fromTo(
        "[data-hold]",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 75%", end: "top 35%", scrub: 0.3 },
        },
      );
    },
    { scope: ref },
  );
  return (
    <section
      ref={ref}
      id="lights-down"
      data-station="lights-down"
      aria-label={tr(lang, "Into the tunnel")}
      className="ground-night relative flex min-h-[95svh] items-end overflow-hidden pb-24 pt-32 md:pb-32"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div aria-hidden className="mb-8 flex gap-4">
          {LAMPS.map((c) => (
            <span key={c} data-lamp className={`size-5 rounded-full ${c} md:size-6`} />
          ))}
        </div>
        <p
          data-hold
          className="font-display text-[clamp(3.6rem,13vw,9rem)] font-black italic leading-[0.86] tracking-[-0.02em] text-white"
        >
          {tr(lang, "Hold on.")}
        </p>
      </div>
    </section>
  );
}
