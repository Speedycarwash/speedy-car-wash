import Image from "next/image";
import { MapPin, Navigation, Phone, Zap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";
import type { Outlet } from "@/lib/types";

const act =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-brand px-3 " +
  "text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white cursor-pointer";

// First two comma-separated parts of the address, e.g. "Mile 7, Jalan Putatan"
const shortAddress = (a: string) => a.split(",").slice(0, 2).join(",").trim();

export function OutletsTeaser({ outlets, phoneTel }: { outlets: Outlet[]; phoneTel: string }) {
  const sorted = [...outlets].sort((a, b) => a.sort - b.sort);
  return (
    <Section
      tone="soft"
      eyebrow="Find us"
      title={`${outlets.length} outlets across Sabah`}
      intro="Open daily, 8AM to 8PM. Swipe to browse, then tap to navigate."
    >
      <div
        role="region"
        aria-label="Outlets, scroll sideways"
        tabIndex={0}
        className="relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3"
      >
        {sorted.map((o) => (
          <article
            key={o.slug}
            className="relative flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-(--radius-card) border border-brand-line bg-foam shadow-card sm:w-[55%] md:w-auto"
          >
            <div className="relative aspect-[16/10] bg-brand-soft">
              <Image
                src={img(o.image)}
                alt={`Speedy Car Wash ${o.name} outlet`}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 82vw"
                className="object-cover"
              />
              {o.expressLane && (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-sm font-bold text-brand-ink">
                  <Zap size={14} aria-hidden /> Express Lane
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-3xl">{o.name}</h3>
              <p className="mt-1 flex-1 text-muted">{shortAddress(o.address)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className={act}>
                  <MapPin size={16} aria-hidden /> Maps
                  <span className="sr-only"> for {o.name}</span>
                </a>
                {o.wazeUrl && (
                  <a href={o.wazeUrl} target="_blank" rel="noopener noreferrer" className={act}>
                    <Navigation size={16} aria-hidden /> Waze
                    <span className="sr-only"> for {o.name}</span>
                  </a>
                )}
                <a href={phoneTel} className={act}>
                  <Phone size={16} aria-hidden /> Call
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <Button href="/outlets/" variant="brand">
          See all outlets
        </Button>
      </div>
    </Section>
  );
}
