"use client";
// Station 4, Foam: the peak, and signature move part 2. Four aligned frames of
// the same car (dusty, foam, rinse, shine) are stacked. Scrolling sweeps red,
// yellow and blue foam curtains across and leaves the car drenched, then a sheet
// of water rinses it, then a glint polishes it to a shine. The longest hold on
// the page. Reduced motion / no JS: the four states as a captioned sequence.
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type Frames = { dusty: string; foam: string; rinse: string; shine: string };
type Props = { frames: Frames; rainbowSmall?: string; rainbowBig?: string };

const FRAME_ALT: Record<keyof Frames, string> = {
  dusty: "The yellow car inside the wash tunnel, still dusty",
  foam: "The car covered in red, yellow and blue Rainbow Shampoo foam",
  rinse: "Clear water rinsing the coloured foam off the car",
  shine: "The car clean and shining at the end of the tunnel",
};

// Bubble texture for the foam curtains, on top of each band colour.
const BUBBLES =
  "radial-gradient(circle 15px at 22px 26px, rgb(255 255 255 / 0.55) 94%, transparent 100%) 0 0 / 92px 112px," +
  "radial-gradient(circle 7px at 64px 74px, rgb(255 255 255 / 0.7) 94%, transparent 100%) 0 0 / 92px 112px," +
  "radial-gradient(circle 24px at 78px 22px, rgb(255 255 255 / 0.28) 94%, transparent 100%) 0 0 / 134px 156px," +
  "radial-gradient(circle 4px at 40px 120px, rgb(255 255 255 / 0.8) 94%, transparent 100%) 0 0 / 134px 156px";
// A bubbly leading edge: a column of circles, then solid.
const SCALLOP =
  "radial-gradient(circle 52px at 60px 60px, #000 97%, transparent 100%) 0 0 / 120px 120px repeat-y," +
  "linear-gradient(#000, #000) 60px 0 / 100% 100% no-repeat";

const BANDS = ["var(--color-rain-red)", "var(--color-rain-yellow)", "var(--color-rain-blue)"];

const FLOAT = [
  { x: 8, y: 30, r: 2.4 },
  { x: 18, y: 72, r: 1.4 },
  { x: 33, y: 50, r: 3.2 },
  { x: 47, y: 86, r: 1.8 },
  { x: 58, y: 18, r: 1.2 },
  { x: 66, y: 64, r: 2.8 },
  { x: 79, y: 40, r: 1.6 },
  { x: 88, y: 80, r: 3.6 },
  { x: 95, y: 22, r: 2 },
  { x: 72, y: 94, r: 1.3 },
];

const SPARKLES = [
  { left: "62%", top: "36%", size: "3.2rem" },
  { left: "83%", top: "52%", size: "2.2rem" },
  { left: "71%", top: "68%", size: "1.6rem" },
];

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-full w-full">
      <path d="M12 0c.9 6.3 4.8 10.6 12 12-7.2 1.4-11.1 5.7-12 12-.9-6.3-4.8-10.6-12-12C7.2 10.6 11.1 6.3 12 0z" fill="#fff" />
    </svg>
  );
}

export function FoamTunnel({ frames, rainbowSmall, rainbowBig }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();

  const states = [
    {
      key: "dusty" as const,
      word: tr(lang, "Dusty."),
      tone: "text-white/90",
      say: tr(lang, "A week of Sabah roads on it. Not for long."),
    },
    {
      key: "foam" as const,
      word: tr(lang, "Foam!"),
      tone: "text-sun",
      say: tr(lang, "Rainbow Shampoo in red, yellow and blue. Imported, with added wax for a smoother shine."),
    },
    {
      key: "rinse" as const,
      word: tr(lang, "Rinse."),
      tone: "text-white",
      say: tr(lang, "Every colour rinses off clean. It never stains your paint."),
    },
    {
      key: "shine" as const,
      word: tr(lang, "Shine."),
      tone: "text-sun",
      say: tr(lang, "Glossy, smooth, and out you roll."),
    },
  ];

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const stage = root.querySelector<HTMLElement>("[data-stage]");
      if (!stage || getComputedStyle(stage).position !== "sticky") return;

      const q = gsap.utils.selector(root);
      const framesBox = q("[data-frames]")[0] as HTMLElement;
      const foam = q("[data-frame='foam']")[0] as HTMLElement;
      const rinse = q("[data-frame='rinse']")[0] as HTMLElement;
      const shine = q("[data-frame='shine']")[0] as HTMLElement;
      const bands = q("[data-band]") as HTMLElement[];
      const water = q("[data-water]")[0] as HTMLElement;
      const glint = q("[data-glint]")[0] as HTMLElement;

      // Measurements (vw units for the curtain, px for the water sheet).
      let vw = window.innerWidth;
      let framesH = framesBox.offsetHeight;
      let waterH = water.offsetHeight;
      const bandW = () => (vw < 768 ? 72 : 40); // band width, in vw
      const measure = () => {
        vw = window.innerWidth;
        framesH = framesBox.offsetHeight;
        waterH = water.offsetHeight;
      };
      ScrollTrigger.addEventListener("refreshInit", measure);

      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      const clampPct = (v: number) => Math.min(100, Math.max(0, v));

      const sweep = { p: 0 };
      const applySweep = () => {
        const W = bandW();
        const gap = vw < 768 ? 16 : 10;
        bands.forEach((b, i) => {
          const x = lerp(100 + i * gap, -W - (2 - i) * gap - 10, sweep.p);
          b.style.transform = `translate3d(${x}vw,0,0)`;
        });
        const blueX = lerp(100 + 2 * gap, -W - 10, sweep.p);
        foam.style.clipPath = `inset(0 0 0 ${clampPct(blueX + W * 0.5)}%)`;
      };

      const wash = { p: 0 };
      const applyWash = () => {
        const y = lerp(-waterH, framesH + waterH * 0.2, wash.p);
        water.style.transform = `translate3d(0,${y}px,0)`;
        const line = ((y + waterH * 0.55) / framesH) * 100;
        rinse.style.clipPath = `inset(0 0 ${clampPct(100 - line)}% 0)`;
      };

      const polish = { p: 0 };
      const applyPolish = () => {
        const a = lerp(-25, 125, polish.p);
        glint.style.transform = `translate3d(${a}vw,0,0) skewX(-18deg)`;
        shine.style.clipPath = `polygon(0 0, ${a + 9}% 0, ${a - 9}% 100%, 0 100%)`;
      };
      applySweep();
      applyWash();
      applyPolish();

      // Words and lines: only the first state shows at the start.
      gsap.set(q("[data-word]:not([data-word='dusty']), [data-say]:not([data-say='dusty'])"), {
        opacity: 0,
        yPercent: 40,
      });
      gsap.set(q("[data-sparkle]"), { opacity: 0, scale: 0.6, rotate: -30 });

      const swap = (from: string, to: string) =>
        gsap
          .timeline()
          .to(q(`[data-word='${from}'], [data-say='${from}']`), { opacity: 0, yPercent: -40, duration: 0.03 })
          .to(q(`[data-word='${to}'], [data-say='${to}']`), { opacity: 1, yPercent: 0, duration: 0.035 }, ">-0.01");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.to(framesBox, { scale: 1.07, duration: 1 }, 0)
        .to(sweep, { p: 1, duration: 0.25, onUpdate: applySweep }, 0.06)
        .add(swap("dusty", "foam"), 0.17)
        .fromTo(q("[data-float]"), { yPercent: 30, opacity: 0 }, { yPercent: -90, opacity: 0.9, duration: 0.28 }, 0.2)
        .to(q("[data-float]"), { yPercent: -160, opacity: 0, duration: 0.14 }, 0.48)
        .to(wash, { p: 1, duration: 0.13, onUpdate: applyWash }, 0.5)
        .add(swap("foam", "rinse"), 0.56)
        .to(polish, { p: 1, duration: 0.13, onUpdate: applyPolish }, 0.74)
        .add(swap("rinse", "shine"), 0.8)
        .to(q("[data-sparkle]"), { opacity: 1, scale: 1, rotate: 0, stagger: 0.02, duration: 0.05, ease: "back.out(2)" }, 0.86)
        .to({}, { duration: 0.06 }, 0.94);

      return () => ScrollTrigger.removeEventListener("refreshInit", measure);
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="foam"
      data-station="foam"
      data-sticky
      aria-labelledby="foam-title"
      className="ground-deep relative"
    >
      {/* Animated: the pinned wash */}
      <div className="motion-only scene-foam">
        <div data-stage className="scene-stage relative">
          <h2 id="foam-title" className="sr-only">
            {tr(lang, "The wash: dusty, rainbow foam, rinse, shine")}
          </h2>

          <div
            data-frames
            className="absolute inset-x-0 top-0 h-[62%] origin-[60%_50%] overflow-hidden md:inset-0 md:h-full"
          >
            {states.map((s, i) => (
              <div
                key={s.key}
                data-frame={s.key}
                className="absolute inset-0"
                style={i === 0 ? undefined : { clipPath: "inset(0 0 0 100%)" }}
              >
                <Image
                  src={frames[s.key]}
                  alt={tr(lang, FRAME_ALT[s.key])}
                  fill
                  sizes="100vw"
                  className="object-cover object-[70%_50%] md:object-[60%_50%]"
                />
              </div>
            ))}
            {/* The rinse: a falling sheet of water */}
            <div
              data-water
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0)_0_18px,rgb(255_255_255/0.32)_18px_20px,rgb(255_255_255/0)_20px_37px),linear-gradient(to_bottom,rgb(205_232_255/0)_0%,rgb(205_232_255/0.55)_50%,rgb(255_255_255/0.9)_68%,rgb(205_232_255/0)_100%)] md:left-[30%]"
              style={{
                transform: "translate3d(0,-120%,0)",
                maskImage: "linear-gradient(to right, transparent, #000 22%, #000 88%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 22%, #000 88%, transparent)",
              }}
            />

            {/* The polish: one bright glint */}
            <div
              data-glint
              aria-hidden
              className="pointer-events-none absolute -top-[10%] left-0 h-[120%] w-[14vw] bg-linear-to-r from-white/0 via-white/90 to-white/0"
              style={{ transform: "translate3d(-40vw,0,0) skewX(-18deg)" }}
            />
            {/* Phones: the frame melts into the copy ground below it */}
            <div
              aria-hidden
              className="absolute inset-x-0 -bottom-px h-2/5 bg-linear-to-t from-brand-deep from-10% to-transparent md:hidden"
            />
          </div>

          {/* Desktop: a column of density under the copy, not a full-frame scrim */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-brand-deep/92 via-brand-deep/55 via-38% to-transparent to-60% md:block"
          />

          {/* Sparkles at the shine */}
          {SPARKLES.map((s, i) => (
            <span
              key={i}
              data-sparkle
              aria-hidden
              className="pointer-events-none absolute hidden md:block"
              style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
            >
              <Sparkle />
            </span>
          ))}

          {/* Rising foam bubbles */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {FLOAT.map((b, i) => (
              <circle
                key={i}
                data-float
                cx={b.x}
                cy={b.y}
                r={b.r}
                fill="rgb(255 255 255 / 0.22)"
                stroke="rgb(255 255 255 / 0.75)"
                strokeWidth="0.25"
                opacity="0"
              />
            ))}
          </svg>

          {/* The foam curtains: red, yellow, blue */}
          {BANDS.map((c, i) => (
            <div
              key={c}
              data-band
              aria-hidden
              className="pointer-events-none absolute -top-[5%] left-0 h-[110%] w-[72vw] md:w-[40vw]"
              style={{
                transform: `translate3d(${110 + i * 10}vw,0,0)`,
                background: `${BUBBLES}, ${c}`,
                mask: SCALLOP,
                WebkitMask: SCALLOP,
              }}
            />
          ))}

          {/* Copy */}
          <div className="absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] top-[60%] px-4 pt-2 sm:px-6 md:bottom-0 md:left-[max(1.5rem,calc((100vw-72rem)/2))] md:right-auto md:top-0 md:flex md:w-[min(40vw,32rem)] md:items-center md:px-0 md:pb-16">
            <div className="relative h-full w-full md:h-auto">
              <div className="relative h-[clamp(4.4rem,16vw,11rem)]">
                {states.map((s) => (
                  <p
                    key={s.key}
                    data-word={s.key}
                    aria-hidden
                    className={`absolute inset-x-0 top-0 font-display text-[clamp(4.4rem,16vw,11rem)] font-black italic leading-[0.86] tracking-[-0.02em] ${s.tone}`}
                  >
                    {s.word}
                  </p>
                ))}
              </div>
              <div className="relative mt-3 min-h-[7.5rem] md:mt-6 md:min-h-[9rem]">
                {states.map((s) => (
                  <div key={s.key} data-say={s.key} className="absolute inset-x-0 top-0">
                    <p className="max-w-md text-lg font-medium leading-snug text-white md:text-2xl">{s.say}</p>
                    {s.key === "foam" && rainbowSmall && (
                      <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold text-brand-ink md:text-base">
                        <span aria-hidden className="rainbow-bands size-6 rounded-full" />
                        {tr(lang, "Rainbow Wash")} {rainbowSmall}
                        {rainbowBig && <span className="font-medium text-muted">{tr(lang, "(big car {price})", { price: rainbowBig })}</span>}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Static: reduced motion or no JS */}
      <div className="static-only py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-5xl text-white sm:text-6xl md:text-7xl">
            {tr(lang, "Dusty to shining,")} <span className="text-sun">{tr(lang, "in about 4 minutes.")}</span>
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {states.map((s) => (
              <li key={s.key} className="overflow-hidden rounded-(--radius-card) bg-brand-ink">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={frames[s.key]}
                    alt={tr(lang, FRAME_ALT[s.key])}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-[65%_50%]"
                  />
                </div>
                <div className="p-5">
                  <p className={`font-display text-5xl font-black italic leading-none ${s.tone}`}>{s.word}</p>
                  <p className="mt-2 text-white/90">{s.say}</p>
                  {s.key === "foam" && rainbowSmall && (
                    <p className="mt-2 font-bold text-sun">
                      {tr(lang, "Rainbow Wash")} {rainbowSmall}
                      {rainbowBig ? ` ${tr(lang, "(big car {price})", { price: rainbowBig })}` : ""}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
