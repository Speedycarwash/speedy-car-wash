"use client";
// Outlets list with opt-in "nearest outlet" sorting and a single lazy map embed.
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { LocateFixed, MapPin, Navigation, Phone, Zap, Clock, Map as MapIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { prefersReducedMotion } from "@/lib/gsap";
import type { Outlet } from "@/lib/types";
import { imgPosition } from "@/lib/images";
import Link from "next/link";
import { ROUTES } from "@/lib/i18n";
import { tr, trHours } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

export type OutletView = Outlet & { imageSrc: string };

type LocateStatus =
  | "idle"
  | "locating"
  | "ok"
  | "denied"
  | "unavailable"
  | "timeout"
  | "unsupported";

const MESSAGES: Record<Exclude<LocateStatus, "idle" | "locating" | "ok">, string> = {
  denied:
    "Location access is turned off, so we can't sort by distance. You can still pick an outlet below.",
  unavailable:
    "We couldn't work out where you are just now. You can still pick an outlet below.",
  timeout: "Finding your location took too long. Please try again, or pick an outlet below.",
  unsupported: "This browser can't share your location. You can still pick an outlet below.",
};

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const linkBase =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-base font-bold " +
  "transition-[transform,background-color,color,box-shadow,border-color] duration-150 active:translate-y-px active:scale-[0.97] " +
  "motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer";
const linkGhost = `${linkBase} border-2 border-white/80 text-white hover:border-white hover:bg-white hover:text-brand-deep`;
const linkSun = `${linkBase} bg-sun text-brand-ink hover:bg-sun-deep`;

// Desktop rhythm for the sign grid (6 columns): wide, narrow, narrow, wide, half, half.
const WIDE_PATTERN = [4, 2, 2, 4, 3, 3] as const;
const SPAN: Record<number, string> = {
  4: "lg:col-span-4",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

export function OutletsExplorer({ outlets }: { outlets: OutletView[] }) {
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<LocateStatus>("idle");
  const [selected, setSelected] = useState<string | null>(
    () => outlets.find((o) => o.lat !== null && o.lng !== null)?.slug ?? null,
  );
  const mapRef = useRef<HTMLDivElement>(null);
  const lang = useLang();

  const distances = useMemo(() => {
    const map = new Map<string, number>();
    if (!origin) return map;
    for (const o of outlets) {
      if (o.lat !== null && o.lng !== null) {
        map.set(o.slug, haversineKm(origin.lat, origin.lng, o.lat, o.lng));
      }
    }
    return map;
  }, [origin, outlets]);

  const ordered = useMemo(() => {
    if (!origin) return outlets;
    return [...outlets].sort((a, b) => {
      const da = distances.get(a.slug);
      const db = distances.get(b.slug);
      if (da === undefined && db === undefined) return a.sort - b.sort;
      if (da === undefined) return 1;
      if (db === undefined) return -1;
      return da - db;
    });
  }, [origin, outlets, distances]);

  const current = outlets.find((o) => o.slug === selected) ?? null;

  function locate() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus("unsupported");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setStatus("ok");
      },
      (err) => {
        setStatus(err.code === 1 ? "denied" : err.code === 3 ? "timeout" : "unavailable");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  function showOnMap(slug: string) {
    setSelected(slug);
    mapRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }

  const message =
    status === "ok"
      ? tr(lang, "Sorted from nearest to farthest.")
      : status === "locating"
        ? tr(lang, "Finding your location…")
        : status === "idle"
          ? ""
          : tr(lang, MESSAGES[status]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={locate}
          disabled={status === "locating"}
          className={`${linkSun} bevel self-start disabled:cursor-wait disabled:opacity-70`}
        >
          <LocateFixed className="size-5" aria-hidden />
          {tr(lang, status === "locating" ? "Finding you…" : "Find my nearest outlet")}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={`text-base font-medium ${status === "ok" ? "text-success" : "text-muted"}`}
        >
          {message}
        </p>
      </div>

      {/* The map: a framed road-sign panel with a yellow caption strip. */}
      <div
        ref={mapRef}
        className="ground-blue mt-8 scroll-mt-24 overflow-hidden rounded-(--radius-card) p-2 sm:p-3"
      >
        {current && current.lat !== null && current.lng !== null ? (
          <>
            <iframe
              key={current.slug}
              title={tr(lang, "Map showing Speedy Car Wash {name}", { name: current.name })}
              src={`https://www.google.com/maps?q=${current.lat},${current.lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full rounded-xl border-0 bg-white sm:aspect-[16/7]"
            />
            <p className="flex items-center gap-2 px-2 pb-1 pt-3 text-base font-bold text-white sm:px-3">
              <MapPin className="size-5 text-sun" aria-hidden />
              {tr(lang, "Showing Speedy Car Wash {name}", { name: current.name })}
            </p>
          </>
        ) : (
          <p className="p-6 text-base text-white/90">
            {tr(lang, "Choose an outlet with “Show on map” to see it here.")}
          </p>
        )}
      </div>

      <Reveal
        as="ul"
        className="mt-10 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6"
      >
        {ordered.map((o, idx) => {
          const km = distances.get(o.slug);
          const hasCoords = o.lat !== null && o.lng !== null;
          const isSelected = selected === o.slug;
          const wide = WIDE_PATTERN[idx % WIDE_PATTERN.length] === 4;
          return (
            <li
              key={o.slug}
              data-reveal
              className={`ground-blue relative flex flex-col overflow-hidden rounded-(--radius-card) ${
                SPAN[WIDE_PATTERN[idx % WIDE_PATTERN.length]]
              } ${wide ? "lg:flex-row" : ""}`}
            >
              {/* sign border: a white rounded line inset from the edge */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-2 z-10 rounded-[0.9rem] border-2 border-white/90"
              />
              <div
                className={`relative aspect-[16/10] shrink-0 bg-brand-deep ${
                  wide ? "lg:aspect-auto lg:w-[44%]" : "lg:aspect-[16/9]"
                }`}
              >
                <Image
                  src={o.imageSrc}
                  alt={tr(lang, "Speedy Car Wash {name}: the drive-thru wash bay and price signboard", { name: o.name })}
                  fill
                  sizes={
                    wide
                      ? "(min-width: 1024px) 840px, (min-width: 640px) 50vw, 100vw"
                      : "(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                  }
                  quality={90}
                  style={{ objectPosition: imgPosition(o.image) }}
                  className="object-cover"
                />
                {o.expressLane && (
                  <span className="absolute left-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide text-brand-ink">
                    <Zap className="size-4" aria-hidden />
                    {tr(lang, "Express Lane")}
                  </span>
                )}
              </div>
              <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? "lg:justify-center" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-5xl text-white">{o.name}</h3>
                  {km !== undefined && (
                    <span className="num mt-1 shrink-0 rounded-full bg-sun px-3 py-1 text-sm font-extrabold text-brand-ink">
                      {tr(lang, "{km} km away", { km: km.toFixed(1) })}
                    </span>
                  )}
                </div>
                <p className="mt-3 flex gap-2 text-base text-white/90">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden />
                  <span>{o.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-base text-white/90">
                  <Clock className="size-5 shrink-0 text-sun" aria-hidden />
                  {trHours(lang, o.hours)}
                </p>

                <div className={`grid grid-cols-2 gap-2 pt-5 ${wide ? "lg:mt-0" : "mt-auto"}`}>
                  <a
                    href={o.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkGhost} ${o.wazeUrl ? "" : "col-span-2"}`}
                  >
                    <Navigation className="size-5" aria-hidden />
                    Google Maps
                  </a>
                  {o.wazeUrl && (
                    <a
                      href={o.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkGhost}
                    >
                      <Navigation className="size-5" aria-hidden />
                      Waze
                    </a>
                  )}
                  <a href={o.phoneTel} className={`${linkSun} bevel col-span-2`}>
                    <Phone className="size-5" aria-hidden />
                    {tr(lang, "Call {phone}", { phone: o.phoneDisplay })}
                  </a>
                </div>

                {hasCoords && (
                  <button
                    type="button"
                    onClick={() => showOnMap(o.slug)}
                    aria-pressed={isSelected}
                    className="mt-2 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full text-base font-bold text-white underline-offset-4 hover:underline hover:decoration-sun active:opacity-80"
                  >
                    <MapIcon className="size-5 text-sun" aria-hidden />
                    {tr(lang, isSelected ? "Shown on map" : "Show on map")}
                  </button>
                )}
                <Link
                  href={ROUTES[lang].outlet(o.slug)}
                  className="inline-flex min-h-11 items-center justify-center text-base font-bold text-sun underline underline-offset-4"
                >
                  {tr(lang, "Outlet details")}<span className="sr-only"> {o.name}</span>
                </Link>
              </div>
            </li>
          );
        })}
      </Reveal>
    </div>
  );
}
