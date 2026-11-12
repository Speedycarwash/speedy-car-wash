"use client";
// Sticky row of category chips. Scrolls horizontally inside itself on mobile,
// and highlights the group currently in view (IntersectionObserver).
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

export type NavItem = { id: string; label: string };

export function CategoryNav({ items }: { items: NavItem[] }) {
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
      aria-label="Price categories"
      className="sticky top-16 z-40 -mx-4 mb-8 border-b border-brand-line bg-brand-soft/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 md:top-20"
    >
      <ul
        ref={rowRef}
        className="relative flex gap-2 overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((i) => {
          const on = i.id === active;
          return (
            <li key={i.id} className="shrink-0">
              <a
                href={`#cat-${i.id}`}
                data-chip={i.id}
                aria-current={on ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border-2 px-5 text-sm font-semibold transition-[background-color,color,border-color] duration-200 motion-reduce:transition-none ${
                  on
                    ? "border-brand bg-brand text-white"
                    : "border-brand-line bg-foam text-brand-ink hover:border-brand"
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
