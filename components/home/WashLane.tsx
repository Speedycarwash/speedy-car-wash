"use client";
// Signature move, part 1: the station board. A fixed lane with a little yellow car
// that drives along as you scroll, and a wash clock that counts 4:00 down to 0:00,
// spending most of its time in the foam. Desktop: a bar along the bottom edge with
// a link per station. Phones: a slim strip under the header.
// Reads [data-station] scenes on the page; writes straight to the DOM (no re-renders).
import { useEffect, useRef } from "react";
import { STOPS, SEGMENTS, formatClock } from "./stations";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = ([a, b]: [number, number], t: number) => a + (b - a) * t;

function LaneCar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 22" aria-hidden className={className}>
      {/* drawn facing left; mirrored so the nose points the way the car drives (right) */}
      <g transform="translate(48 0) scale(-1 1)">
      <path
        d="M3 15.5c0-2.6 1.6-4.2 4.4-4.8l6.4-1.3 6.2-5.1c1-.8 2.2-1.3 3.5-1.3h10.4c1.7 0 3.2.8 4.2 2.1l3.4 4.6c2.6.6 3.5 2 3.5 4.3v2.1c0 .9-.7 1.6-1.6 1.6H4.6c-.9 0-1.6-.7-1.6-1.6z"
        fill="var(--color-sun)"
      />
      <path d="M16.5 9.2 21.6 5c.6-.5 1.3-.7 2-.7h4.6v4.9z" fill="var(--color-brand-ink)" opacity=".85" />
      <path d="M30.4 4.3h3.3c1 0 1.9.5 2.5 1.2l2.9 3.7h-8.7z" fill="var(--color-brand-ink)" opacity=".85" />
      <circle cx="13" cy="17.5" r="3.6" fill="var(--color-brand-ink)" />
      <circle cx="13" cy="17.5" r="1.4" fill="#fff" />
      <circle cx="37" cy="17.5" r="3.6" fill="var(--color-brand-ink)" />
      <circle cx="37" cy="17.5" r="1.4" fill="#fff" />
      </g>
    </svg>
  );
}

export function WashLane() {
  const lang = useLang();
  const deskRef = useRef<HTMLElement>(null);
  const mobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desk = deskRef.current;
    const mob = mobRef.current;
    if (!desk || !mob) return;

    const clocks = [desk, mob].map((r) => r.querySelector<HTMLElement>("[data-clock]"));
    const mobLabel = mob.querySelector<HTMLElement>("[data-label]");
    const stopEls = Array.from(desk.querySelectorAll<HTMLElement>("[data-stop]"));
    const mobDots = Array.from(mob.querySelectorAll<HTMLElement>("[data-dot]"));
    let scenes: HTMLElement[] = [];
    let lastStop = -1;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!scenes.length) scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-station]"));
      const vh = window.innerHeight;
      const y = window.scrollY;
      let lane = 0;
      let clock = 240;
      let exitBottom = Infinity;

      for (const el of scenes) {
        const id = el.dataset.station ?? "";
        const seg = SEGMENTS[id];
        if (!seg) continue;
        const r = el.getBoundingClientRect();
        const top = r.top + y;
        const pinned = el.dataset.sticky !== undefined && r.height > vh * 1.05;
        let p: number;
        if (pinned) p = (y - top) / (r.height - vh);
        else if (id === "exit") p = (y + vh - top) / r.height;
        else p = (y + vh * 0.5 - top) / r.height;
        p = clamp(p);
        if (p > 0) {
          lane = mix(seg.lane, p);
          clock = mix(seg.clock, p);
        }
        if (id === "exit") exitBottom = r.bottom;
      }

      const laneStr = lane.toFixed(4);
      desk.style.setProperty("--lane", laneStr);
      mob.style.setProperty("--lane", laneStr);
      const text = formatClock(clock);
      clocks.forEach((c) => {
        if (c && c.textContent !== text) c.textContent = text;
      });

      const stop = Math.min(STOPS.length - 1, Math.floor(lane * (STOPS.length - 1) + 0.02));
      if (stop !== lastStop) {
        lastStop = stop;
        stopEls.forEach((s, i) => s.toggleAttribute("data-on", i === stop));
        mobDots.forEach((d, i) => d.toggleAttribute("data-on", i <= stop));
        if (mobLabel) mobLabel.textContent = tr(lang, STOPS[stop].label);
      }

      // Step aside once the footer is in view, and keep the phone strip out of the hero's first frame.
      desk.toggleAttribute("data-away", exitBottom < vh - 24);
      mob.toggleAttribute("data-away", y < 48 || exitBottom < vh - 24);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      scenes = [];
      onScroll();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [lang]);

  const jump = (target: string, sub: number) => (e: React.MouseEvent) => {
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, el.offsetHeight - vh);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + travel * sub, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <nav
        ref={deskRef}
        aria-label={tr(lang, "Wash stations")}
        className="pointer-events-none fixed inset-x-4 bottom-4 z-40 hidden transition-[transform,opacity] duration-300 ease-(--ease-out-soft) data-away:translate-y-[140%] data-away:opacity-0 md:block"
      >
        <div className="pointer-events-auto mx-auto flex max-w-5xl items-center gap-3 rounded-full bg-night p-1.5 pr-4 text-white shadow-ticket ring-1 ring-white/10">
          <p className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-sun pl-4 pr-3.5 text-brand-ink">
            <span data-clock className="num font-display text-[1.7rem] font-black italic leading-none">
              4:00
            </span>
            <span className="text-[0.62rem] font-extrabold uppercase leading-[1.05] tracking-[0.08em]">
              {tr(lang, "Wash")}
              <br />
              {tr(lang, "clock")}
            </span>
          </p>
          <div className="relative h-12 flex-1">
            <div aria-hidden className="lane-dash absolute inset-x-[6.25%] top-[15px] h-[2px] text-white/30" />
            <ol className="relative grid h-full grid-cols-8">
              {STOPS.map((s) => (
                <li key={s.label} className="relative">
                  <a
                    href={`#${s.target}`}
                    data-stop
                    onClick={jump(s.target, s.sub)}
                    className="group flex h-full flex-col items-center justify-end rounded-lg pb-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-white/60 transition-colors duration-150 hover:text-white data-on:text-sun"
                  >
                    <span
                      aria-hidden
                      className="absolute top-[12px] size-2 rounded-full bg-white/35 transition-colors group-data-on:bg-sun"
                    />
                    {tr(lang, s.label)}
                  </a>
                </li>
              ))}
            </ol>
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[6.25%] right-[6.25%]">
              <div className="absolute inset-0 translate-x-[calc(var(--lane,0)*100%)]">
                <LaneCar className="absolute left-0 top-[16px] h-[18px] w-auto -translate-x-1/2 -translate-y-full" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div
        ref={mobRef}
        aria-hidden
        className="fixed inset-x-0 top-16 z-40 flex h-9 items-center gap-3 bg-night px-4 text-white shadow-card transition-[transform,opacity] duration-300 ease-(--ease-out-soft) data-away:-translate-y-full data-away:opacity-0 md:hidden"
      >
        <span data-clock className="num font-display text-xl font-black italic leading-none text-sun">
          4:00
        </span>
        <span data-label className="w-16 shrink-0 text-[0.68rem] font-extrabold uppercase tracking-[0.1em]">
          {tr(lang, "Arrive")}
        </span>
        <div className="relative h-full flex-1">
          <div className="lane-dash absolute inset-x-1 top-1/2 h-[2px] -translate-y-1/2 text-white/25" />
          <div className="absolute inset-x-1 top-1/2 flex -translate-y-1/2 justify-between">
            {STOPS.map((s) => (
              <span key={s.label} data-dot className="size-1.5 rounded-full bg-white/30 data-on:bg-sun" />
            ))}
          </div>
          <div className="absolute inset-y-0 left-1 right-1">
            <div className="absolute inset-0 translate-x-[calc(var(--lane,0)*100%)]">
              <LaneCar className="absolute left-0 top-1/2 h-3.5 w-auto -translate-x-1/2 -translate-y-[85%]" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
