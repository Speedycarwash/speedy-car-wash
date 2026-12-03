"use client";
// Station 6, Pay. Calm, readable: a paper receipt with the prices as rows. When it
// scrolls into view the numbers count up once; the server markup already has the
// final values, so no JS or reduced motion shows the exact price strings.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import type { ServicePrice } from "@/lib/types";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";
import { localHref } from "@/lib/lang-path";

type Group = { title: string; small?: ServicePrice; big?: ServicePrice };

function Row({ label, sp }: { label: string; sp: ServicePrice }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-base font-semibold">{label}</span>
      <span aria-hidden className="min-w-6 flex-1 border-b-[3px] border-dotted border-brand-ink/40" />
      <span
        data-price={sp.price}
        data-amount={sp.amount ?? ""}
        className="num font-display text-4xl font-black italic leading-none sm:text-5xl"
      >
        {sp.price}
      </span>
    </div>
  );
}

export function PriceBoard({ groups }: { groups: Group[] }) {
  const lang = useLang();
  const root = useRef<HTMLElement>(null);
  const receipt = useRef<HTMLDivElement>(null);
  const rows = groups.filter((g) => g.small || g.big);

  useGSAP(
    () => {
      const el = receipt.current;
      if (!el || prefersReducedMotion()) return;
      const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-price]")).flatMap((node) => {
        const amount = Number(node.dataset.amount);
        const price = node.dataset.price ?? "";
        if (node.dataset.amount === "" || !Number.isFinite(amount)) return [];
        const m = price.match(/\d+(?:\.\d+)?/);
        if (!m || parseFloat(m[0]) !== amount || m.index === undefined) return [];
        const decimals = (m[0].split(".")[1] ?? "").length;
        return [
          {
            node,
            price,
            amount,
            decimals,
            before: price.slice(0, m.index),
            after: price.slice(m.index + m[0].length),
          },
        ];
      });
      if (!targets.length) return;
      const state = { t: 0 };
      const render = () =>
        targets.forEach((x) => {
          x.node.textContent = `${x.before}${(x.amount * state.t).toFixed(x.decimals)}${x.after}`;
        });
      const finish = () => targets.forEach((x) => (x.node.textContent = x.price));
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter: () => {
            render();
            gsap.to(state, {
              t: 1,
              duration: 1.1,
              ease: "power2.out",
              onUpdate: render,
              onComplete: finish,
            });
          },
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="pay"
      data-station="pay"
      aria-labelledby="pay-title"
      className="relative overflow-hidden bg-brand-soft py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <h2
            id="pay-title"
            className="text-[clamp(3.2rem,9vw,6.5rem)] font-black leading-[0.86] tracking-[-0.02em]"
          >
            {tr(lang, "That’s the whole bill.")}
          </h2>
          <p className="mt-6 max-w-sm text-lg font-medium">
            {tr(lang, "The price is on the board when you drive in. Pick your wash, pay, roll on.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={localHref(lang, "/services/")} variant="brand">
              {tr(lang, "See the full price list")}
            </Button>
            <Button href={localHref(lang, "/promotion/")} variant="outline">
              {tr(lang, "Member prices")}
            </Button>
          </div>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <div className="drop-shadow-[0_24px_30px_rgb(11_26_58/0.22)]">
            <div
              ref={receipt}
              className="tear-both paper-grain mx-auto max-w-lg -rotate-1 bg-paper px-6 py-12 text-brand-ink sm:px-10"
            >
              <p className="font-display text-center text-2xl font-black uppercase italic tracking-[0.08em]">
                SPEEDY CAR WASH
              </p>
              <p aria-hidden className="lane-dash mx-auto mt-3 h-[3px] w-full text-brand-ink/50" />
              <div className="mt-6 space-y-8">
                {rows.map((g) => (
                  <div key={g.title}>
                    <h3 className="text-xl font-extrabold uppercase tracking-wide">{tr(lang, g.title)}</h3>
                    <div className="mt-3 space-y-3">
                      {g.small && <Row label={tr(lang, "Small car")} sp={g.small} />}
                      {g.big && <Row label={tr(lang, "Big car")} sp={g.big} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
