"use client";
// Station 5, Out. A hard cut to white foam. The car came out shining: the signboard's
// own promise, the price stamp that drops in once, and what drivers say on Google.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Review, Settings } from "@/lib/types";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

export function OutStation({
  price,
  reviews,
  settings,
}: {
  price: number;
  reviews: Review[];
  settings: Settings;
}) {
  const root = useRef<HTMLElement>(null);
  const lang = useLang();
  const stamp = useRef<HTMLDivElement>(null);

  const quotes = reviews.filter((r) => r.featured).sort((a, b) => a.sort - b.sort);

  useGSAP(
    () => {
      const el = stamp.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { scale: 1.3, rotate: -14, opacity: 0 },
        {
          scale: 1,
          rotate: -6,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(2)",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="out"
      data-station="out"
      aria-labelledby="out-title"
      className="relative overflow-hidden bg-foam py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <h2
            id="out-title"
            className="text-[clamp(3.2rem,10vw,7rem)] font-black leading-[0.86] tracking-[-0.02em]"
          >
            {tr(lang, "Out in about 4 minutes.")}
          </h2>
          <p
            lang="ms"
            className="font-display mt-8 text-3xl font-extrabold italic text-brand md:text-4xl"
          >
            &ldquo;4 minit sahaja!&rdquo;
          </p>
          <p className="mt-1 text-base text-muted">{tr(lang, "That’s what the signboard says.")}</p>
        </div>

        <div className="flex md:col-span-5 md:items-start md:justify-end">
          <div
            ref={stamp}
            style={{ transform: "rotate(-6deg)" }}
            className="grid size-52 place-content-center rounded-full bg-sun text-center text-brand-ink shadow-lift ring-4 ring-brand-ink ring-offset-4 ring-offset-foam md:size-60 lg:size-72"
          >
            <StampFace price={price} />
          </div>
        </div>

        <div className="md:col-span-12">
          <ul className="grid gap-6 border-t-4 border-brand-ink pt-8 md:grid-cols-3 md:gap-8">
            {quotes.map((r) => (
              <li key={r.id}>
                <blockquote className="text-lg font-medium leading-snug">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <p className="mt-3 text-sm font-bold text-muted">
                  {r.author}, {r.date.slice(0, 4)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-base font-bold">
            <a
              href={settings.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-brand underline hover:text-brand-deep"
            >
              {tr(lang, "{rating} on Google from {count} reviews", { rating: settings.googleRating, count: settings.googleReviewCount })}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function StampFace({ price }: { price: number }) {
  const lang = useLang();
  return (
    <div className="px-4">
      <p className="font-display text-lg font-extrabold uppercase italic leading-none tracking-wide">
        {tr(lang, "from")}
      </p>
      <p className="num font-display text-7xl font-black italic leading-[0.9] lg:text-8xl">
        RM{price}
      </p>
      <p className="mt-1 text-sm font-bold leading-tight">{tr(lang, "Normal Wash, small car")}</p>
    </div>
  );
}
