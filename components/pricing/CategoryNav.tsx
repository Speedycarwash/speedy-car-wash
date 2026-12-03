"use client";
// Sticky row of category chips. Scrolls horizontally inside itself on mobile,
// and highlights the group currently in view (IntersectionObserver).
// Sits on the dark price-list ground: night bar, white chips, sun-yellow active chip.
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

export type NavItem = { id: string; label: string };

export function CategoryNav({ items, ariaLabel = "Price categories" }: { items: NavItem[]; ariaLabel?: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const targets = items
      .map((i) => document.getElementById(`cat-${i.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // Pick the topmost group that is inside the reading band.
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace(/^cat-/, ""));
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  // Keep the active chip visible inside the chip row (horizontal only).
  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!row || !chip) return;
    const left = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={ariaLabel}
      className="ground-night sticky top-16 z-40 -mx-4 mb-10 border-y-2 border-white/10 px-4 py-2.5 sm:-mx-6 sm:px-6 md:top-20 md:mx-0 md:rounded-full md:border-2 md:px-3"
    >
      <ul
        ref={rowRef}
        className="relative flex gap-2 overflow-x-auto overscroll-x-contain py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((i) => {
          const on = i.id === active;
          return (
            <li key={i.id} className="shrink-0">
              <a
                href={`#cat-${i.id}`}
                data-chip={i.id}
                aria-current={on ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-5 text-base font-bold transition-[background-color,color,transform] duration-150 active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100 ${
                  on
                    ? "bg-sun text-brand-ink"
                    : "bg-white/10 text-white hover:bg-white hover:text-brand-ink"
                }`}
              >
                {i.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
