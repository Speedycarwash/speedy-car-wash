"use client";
// Station 1, Arrive. A layered hero: the lane and tunnel arch (back plate), the
// headline, the dusty car (an alpha cutout on its own plane), foreground foam.
// Scrolling drives the car up the lane and into the tunnel while the arch looms
// closer, each plane at its own rate. The car keeps its road contact by scaling
// from its bottom edge. Reduced motion / no JS: the same composition, static.
import Image from "next/image";
import { useRef } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";
import { localHref } from "@/lib/lang-path";

type Props = { price: number; whatsappUrl: string; plateSrc: string; carSrc: string };

// Foreground soap bubbles: fixed positions so server and client match.
// Desktop art in a 160x90 field, phone art in a 50x100 field.
const FG_WIDE = [
  { x: 9, y: 76, r: 9 },
  { x: 21, y: 86, r: 4.5 },
  { x: 3, y: 58, r: 2.6 },
  { x: 150, y: 60, r: 11 },
  { x: 139, y: 82, r: 5 },
  { x: 131, y: 22, r: 3 },
  { x: 156, y: 36, r: 2.2 },
  { x: 104, y: 87, r: 3.4 },
];
const FG_TALL = [
  { x: 6, y: 66, r: 5.5 },
  { x: 14, y: 80, r: 2.6 },
  { x: 45, y: 58, r: 6.5 },
  { x: 39, y: 76, r: 2.4 },
  { x: 47, y: 30, r: 1.8 },
  { x: 3, y: 40, r: 1.6 },
];

function Bubbles({ items, box, id }: { items: typeof FG_WIDE; box: string; id: string }) {
  return (
    <svg viewBox={box} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="72%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="93%" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {items.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#${id})`} />
          <ellipse
            cx={b.x - b.r * 0.38}
            cy={b.y - b.r * 0.42}
            rx={b.r * 0.22}
            ry={b.r * 0.12}
            transform={`rotate(-35 ${b.x - b.r * 0.38} ${b.y - b.r * 0.42})`}
            fill="#fff"
            opacity="0.75"
          />
        </g>
      ))}
    </svg>
  );
}

export function ArriveHero({ price, whatsappUrl, plateSrc, carSrc }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;

      // Intro: the headline lands, the car rolls up into place.
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo("[data-intro='kicker']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 }, 0)
        .fromTo(
          "[data-intro='line']",
          { opacity: 0, yPercent: 60, skewX: -8 },
          { opacity: 1, yPercent: 0, skewX: 0, duration: 0.7, stagger: 0.09 },
          0.08,
        )
        .fromTo("[data-intro='car']", { opacity: 0, y: 70, scale: 1.04 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power2.out" }, 0)
        .fromTo("[data-intro='fg']", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.2 }, 0.2)
        .fromTo("[data-intro='copy']", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.45);

      // Scroll: drive into the tunnel. Only on the pinned layout.
      const stage = root.querySelector<HTMLElement>("[data-stage]");
      if (!stage || getComputedStyle(stage).position !== "sticky") return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 },
      });
      tl.to("[data-l='plate']", { scale: 1.42, duration: 1 }, 0)
        .to("[data-l='title']", { yPercent: -40, scale: 0.86, opacity: 0, duration: 0.55 }, 0)
        .to("[data-l='copy']", { y: -30, opacity: 0, duration: 0.25 }, 0)
        .to("[data-l='car']", { yPercent: -44, scale: 0.3, duration: 0.95, ease: "power1.in" }, 0.02)
        .to("[data-l='car']", { opacity: 0, duration: 0.12 }, 0.86)
        .to("[data-l='fg']", { yPercent: -70, scale: 1.35, opacity: 0, duration: 0.7 }, 0)
        .to("[data-l='dark']", { opacity: 0.88, duration: 0.25 }, 0.75);
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="arrive"
      data-station="arrive"
      data-sticky
      aria-labelledby="arrive-title"
      className="scene-hero relative bg-brand-deep text-white"
    >
      <div data-stage className="scene-stage relative min-h-svh overflow-hidden">
        {/* Back plate: the lane and the tunnel arch */}
        <div data-l="plate" className="absolute inset-0 origin-[50%_46%]">
          <Image
            src={plateSrc}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        {/* Header band and a lead-corner column of density for the type, not a full-frame scrim */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-brand-deep/80 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgb(27_55_132/0.88)_0%,rgb(27_55_132/0.55)_38%,transparent_64%)] md:bg-[radial-gradient(80%_110%_at_0%_20%,rgb(27_55_132/0.92)_0%,rgb(27_55_132/0.65)_36%,transparent_64%)]"
        />

        {/* Headline plane (behind the car), with the copy column under it */}
        <div className="absolute inset-x-0 top-[5.5rem] px-4 sm:px-6 md:top-[15svh] lg:left-[max(0px,calc((100vw-72rem)/2))] lg:right-auto">
        <div data-l="title" className="origin-top-left">
          <p
            data-intro="kicker"
            className="mb-3 inline-flex -skew-x-6 rounded-md bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-ink sm:text-sm"
          >
            <span className="skew-x-6">{tr(lang, "Auto drive-thru car wash, Sabah")}</span>
          </p>
          <h1
            id="arrive-title"
            className="text-[clamp(3.6rem,min(15vw,17svh),9.5rem)] font-black leading-[0.86] tracking-[-0.02em] [text-shadow:0_4px_30px_rgb(11_26_58/0.35)]"
          >
            <span className="block overflow-hidden pb-1">
              <span data-intro="line" className="block">{tr(lang, "Fast, cheap")}</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-intro="line" className="block">
                {tr(lang, "&")} <span className="text-sun">{tr(lang, "clean.")}</span>
              </span>
            </span>
          </h1>
        </div>
        <div data-l="copy" className="mt-4 md:mt-6">
          <p
            data-intro="copy"
            className="max-w-[21rem] text-lg font-semibold leading-snug text-white [text-shadow:0_2px_14px_rgb(11_26_58/0.7)] md:max-w-sm md:text-xl"
          >
            {tr(lang, "Stay in your seat. About 4 minutes, from")}{" "}
            <span className="whitespace-nowrap rounded-md bg-sun px-1.5 font-extrabold text-brand-ink [text-shadow:none]">
              RM{price}
            </span>
            .
          </p>
          <div data-intro="copy" className="mt-6 hidden gap-3 md:flex">
            <Button href={whatsappUrl} variant="sun" icon={<MessageCircle size={20} aria-hidden />}>
              {tr(lang, "WhatsApp us")}
            </Button>
            <Button href={localHref(lang, "/outlets/")} variant="ghost" icon={<MapPin size={20} aria-hidden />}>
              {tr(lang, "Find an outlet")}
            </Button>
          </div>
        </div>
        </div>

        {/* Subject plane: the dusty car, anchored to the lane by its bottom edge */}
        <div
          data-l="car"
          className="absolute bottom-[9svh] left-1/2 w-[118vw] max-w-none origin-bottom -translate-x-1/2 sm:w-[90vw] md:bottom-[1svh] md:w-[80vw] lg:bottom-[-9svh] lg:left-[68%] lg:w-[54vw] xl:bottom-[-4svh] xl:left-[64%] xl:w-[min(60vw,1060px)]"
        >
          <div data-intro="car">
            <Image
              src={carSrc}
              alt={tr(lang, "A dusty yellow car rolling up the lane towards a Speedy wash tunnel")}
              width={1600}
              height={1067}
              preload
              sizes="(min-width: 1024px) 60vw, (min-width: 768px) 80vw, 118vw"
              className="h-auto w-full drop-shadow-[0_30px_30px_rgb(6_12_29/0.45)]"
            />
          </div>
        </div>

        {/* Foreground soap bubbles, the nearest plane */}
        <div data-l="fg" aria-hidden className="pointer-events-none absolute inset-0">
          <div data-intro="fg" className="absolute inset-0">
            <div className="absolute inset-0 hidden md:block">
              <Bubbles items={FG_WIDE} box="0 0 160 90" id="bub-wide" />
            </div>
            <div className="absolute inset-0 md:hidden">
              <Bubbles items={FG_TALL} box="0 0 50 100" id="bub-tall" />
            </div>
          </div>
        </div>

        {/* Into the tunnel: darkness at the end of the drive-in */}
        <div data-l="dark" aria-hidden className="pointer-events-none absolute inset-0 bg-night opacity-0" />
      </div>
    </section>
  );
}
