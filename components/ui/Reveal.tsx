"use client";
// LOCKED primitive. Wrap any block; every descendant with the `data-reveal`
// attribute fades up when it scrolls into view, staggered in DOM order.
// Reduced motion: content is shown immediately (CSS never hides it).
//
//   <Reveal className="grid gap-4">
//     <Card data-reveal />  <Card data-reveal />
//   </Reveal>
import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type RevealProps<T extends ElementType> = {
  as?: T;
  stagger?: number; // seconds between items, default 0.08
  start?: string; // ScrollTrigger start, default "top 85%"
} & ComponentPropsWithoutRef<T>;

export function Reveal<T extends ElementType = "div">({
  as,
  stagger = 0.08,
  start = "top 85%",
  children,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
      if (!items.length) return;
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger,
        scrollTrigger: { trigger: root, start, once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
