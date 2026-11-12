"use client";
// Outlets list with opt-in "nearest outlet" sorting and a single lazy map embed.
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { LocateFixed, MapPin, Navigation, Phone, Zap, Clock, Map as MapIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { prefersReducedMotion } from "@/lib/gsap";
import type { Outlet } from "@/lib/types";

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
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-base font-semibold " +
  "transition-[transform,background-color,color,box-shadow] duration-200 active:scale-[0.97] " +
  "motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer";
const linkOutline = `${linkBase} border-2 border-brand text-brand hover:bg-brand hover:text-white`;
const linkSun = `${linkBase} bg-sun text-brand-ink shadow-card hover:bg-sun-deep`;

export function OutletsExplorer({ outlets, phoneTel }: { outlets: OutletView[]; phoneTel: string }) {
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<LocateStatus>("idle");
  const [selected, setSelected] = useState<string | null>(
    () => outlets.find((o) => o.lat !== null && o.lng !== null)?.slug ?? null,
  );
  const mapRef = useRef<HTMLDivElement>(null);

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
      ? "Sorted from nearest to farthest."
      : status === "locating"
        ? "Finding your location…"
        : status === "idle"
          ? ""
          : MESSAGES[status];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={locate}
          disabled={status === "locating"}
          className={`${linkSun} self-start disabled:cursor-wait disabled:opacity-70`}
        >
          <LocateFixed className="size-5" aria-hidden />
          {status === "locating" ? "Finding you…" : "Find my nearest outlet"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={`text-base ${status === "ok" ? "text-success" : "text-muted"}`}
        >
          {message}
        </p>
      </div>

      <div
        ref={mapRef}
        className="mt-8 scroll-mt-24 overflow-hidden rounded-(--radius-card) bg-white shadow-card"
      >
        {current && current.lat !== null && current.lng !== null ? (
          <>
            <iframe
              key={current.slug}
              title={`Map showing Speedy Car Wash ${current.name}`}
              src={`https://www.google.com/maps?q=${current.lat},${current.lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full border-0 sm:aspect-[16/7]"
            />
            <p className="flex items-center gap-2 px-4 py-3 text-base font-semibold">
              <MapPin className="size-5 text-brand" aria-hidden />
              Showing Speedy Car Wash {current.name}
            </p>
          </>
        ) : (
          <p className="p-6 text-base text-muted">
            Choose an outlet with &ldquo;Show on map&rdquo; to see it here.
          </p>
        )}
      </div>

      <Reveal as="ul" className="mt-8 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((o) => {
          const km = distances.get(o.slug);
          const hasCoords = o.lat !== null && o.lng !== null;
          const isSelected = selected === o.slug;
          return (
            <li
              key={o.slug}
              data-reveal
              className="flex flex-col overflow-hidden rounded-(--radius-card) bg-white shadow-card"
            >
              <div className="relative aspect-[16/10] bg-brand-soft">
                <Image
                  src={o.imageSrc}
                  alt={`Speedy Car Wash ${o.name} outlet`}
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                {o.expressLane && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-sm font-bold text-brand-ink shadow-card">
                    <Zap className="size-4" aria-hidden />
                    Express Lane
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-3xl">{o.name}</h3>
                  {km !== undefined && (
                    <span className="mt-1 shrink-0 rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-deep">
                      {km.toFixed(1)} km away
                    </span>
                  )}
                </div>
                <p className="mt-2 flex gap-2 text-base text-muted">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  <span>{o.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-base text-muted">
                  <Clock className="size-5 shrink-0 text-brand" aria-hidden />
                  {o.hours}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <a
                    href={o.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkOutline} ${o.wazeUrl ? "" : "col-span-2"}`}
                  >
                    <Navigation className="size-5" aria-hidden />
                    Google Maps
                  </a>
                  {o.wazeUrl && (
                    <a
                      href={o.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkOutline}
                    >
                      <Navigation className="size-5" aria-hidden />
                      Waze
                    </a>
                  )}
                  <a href={phoneTel} className={`${linkSun} col-span-2`}>
                    <Phone className="size-5" aria-hidden />
                    Call us
                  </a>
                </div>

                {hasCoords && (
                  <button
                    type="button"
                    onClick={() => showOnMap(o.slug)}
                    aria-pressed={isSelected}
                    className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full text-base font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    <MapIcon className="size-5" aria-hidden />
                    {isSelected ? "Shown on map" : "Show on map"}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </Reveal>
    </div>
  );
}
