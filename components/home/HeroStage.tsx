"use client";
// Client island: owns the hero GSAP timeline. Server-rendered children (copy,
// CTAs, SVG art) are passed in; elements are targeted by data-hero-* attributes.
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function HeroStage({ price, children }: { price: number; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return; // final state is the default markup

      const priceEl = root.querySelector<HTMLElement>("[data-price-count]");
      if (priceEl) priceEl.textContent = "0";

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo("[data-hero-fade]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0)
        .fromTo("[data-hero-line]", { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.14 }, 0.15)
        .fromTo(
          "[data-hero-car]",
          { x: 80, opacity: 0, scale: 1.04 },
          { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
          0.05,
        )
        .fromTo(
          "[data-hero-badge]",
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)" },
          0.5,
        );

      if (priceEl) {
        const counter = { v: 0 };
        tl.to(
          counter,
          {
            v: price,
            duration: 1.1,
            ease: "power2.out",
            onUpdate: () => {
              priceEl.textContent = String(Math.round(counter.v));
            },
          },
          0.5,
        );
      }

      // Depth: the photo drifts a little slower than the page as you scroll away.
      gsap.to("[data-hero-parallax]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref, dependencies: [price] },
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh items-center overflow-hidden bg-brand-deep pb-16 pt-28 text-white md:min-h-[640px] md:pb-20 md:pt-36"
    >
      {children}
    </section>
  );
}
