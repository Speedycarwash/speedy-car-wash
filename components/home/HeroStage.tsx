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
          { x: -460, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.95 },
          0.1,
        )
        .to(
          "[data-hero-car]",
          {
            scaleX: 1.05,
            scaleY: 0.95,
            transformOrigin: "50% 100%",
            duration: 0.12,
            ease: "power1.in",
          },
          ">-0.05",
        )
        .to(
          "[data-hero-car]",
          { scaleX: 1, scaleY: 1, duration: 0.6, ease: "elastic.out(1, 0.45)" },
          ">",
        )
        .fromTo(
          "[data-hero-speed]",
          { scaleX: 0, opacity: 0, transformOrigin: "100% 50%" },
          { scaleX: 1, opacity: 1, duration: 0.5, stagger: 0.07 },
          0.35,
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

      // Ambient loops start once the intro has settled.
      tl.add(() => {
        gsap.to("[data-hero-speed]", {
          x: -26,
          opacity: 0.35,
          duration: 0.55,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.12, repeat: -1, yoyo: true },
        });
        gsap.utils.toArray<SVGElement>("[data-hero-bubble]").forEach((b) => {
          gsap.to(b, {
            y: -gsap.utils.random(28, 60),
            opacity: gsap.utils.random(0.35, 0.7),
            duration: gsap.utils.random(2.6, 4.2),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: gsap.utils.random(0, 1.5),
          });
        });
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
