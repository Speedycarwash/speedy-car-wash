"use client";
// A clip-path wipe scrubbed by scroll: the child is revealed from one edge as its
// block travels up the viewport. Reduced motion / no JS: fully shown.
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = { from?: "left" | "right" | "bottom"; className?: string; children: ReactNode };

const START: Record<NonNullable<Props["from"]>, string> = {
  left: "inset(0 100% 0 0 round 1.25rem)",
  right: "inset(0 0 0 100% round 1.25rem)",
  bottom: "inset(100% 0 0 0 round 1.25rem)",
};

export function ScrollWipe({ from = "left", className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { clipPath: START[from] },
        {
          clipPath: "inset(0 0% 0 0% round 1.25rem)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 88%", end: "top 30%", scrub: 0.4 },
        },
      );
      const img = el.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.18 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "bottom 30%", scrub: 0.4 } },
        );
      }
    },
    { scope: ref, dependencies: [from] },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
