"use client";
// Station, Exit. The close of the tunnel: a ticket machine prints the wash ticket.
// Pinned layouts (tablet and up): scrolling prints the ticket out of the slot over the
// first part of the scene, a small shake as it lands, then it holds while the wash clock
// reaches 0:00. Phones are not pinned: the ticket prints once (~0.9s) when it scrolls
// into view. Reduced motion / no JS: the ticket is simply shown at rest.
import { useId, useRef, useState } from "react";
import { LocateFixed, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CallChooser } from "@/components/layout/CallChooser";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { CallLine, Outlet, Settings } from "@/lib/types";
import { tr, trHours } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type Props = { settings: Settings; outlets: Outlet[]; callLines: CallLine[]; price: number };

type Notice = { tone: "ok" | "info"; text: string };

// Great-circle distance in km between two lat/lng points.
function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

const shortAddress = (address: string) =>
  address
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(", ");

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2 text-[0.95rem] sm:text-base">
      <span className="font-semibold">{label}</span>
      <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.2em] border-b-2 border-dotted border-brand-ink/35" />
      <span className="num text-right font-extrabold">{value}</span>
    </div>
  );
}

export function ExitTicket({ settings, outlets, callLines, price }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();
  const selectId = useId();
  const [slug, setSlug] = useState("");
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const chosen = outlets.find((o) => o.slug === slug) ?? null;

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const stage = root.querySelector<HTMLElement>("[data-stage]");
      const ticket = root.querySelector<HTMLElement>("[data-ticket]");
      if (!stage || !ticket) return;

      if (getComputedStyle(stage).position === "sticky") {
        // Pinned: scrub the print over the first ~45%, a tiny shake, then hold.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        tl.fromTo(ticket, { yPercent: -104 }, { yPercent: 0, duration: 0.45, ease: "power1.out" }, 0)
          .to(ticket, { x: 3, duration: 0.012 }, 0.45)
          .to(ticket, { x: -3, duration: 0.024 }, 0.462)
          .to(ticket, { x: 0, duration: 0.012 }, 0.486)
          .to({}, { duration: 0.01 }, 0.99); // spacer so the timeline spans 0 to 1
        return;
      }

      // Phones: print once when the ticket scrolls into view.
      gsap.fromTo(
        ticket,
        { yPercent: -104 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: ticket, start: "top 85%", once: true },
        },
      );
    },
    { scope: ref },
  );

  function findNearest() {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setNotice({ tone: "info", text: tr(lang, "Your browser can't share your location. Pick an outlet below instead.") });
      return;
    }
    const withCoords = outlets.filter((o) => o.lat !== null && o.lng !== null);
    if (withCoords.length === 0) {
      setNotice({ tone: "info", text: tr(lang, "We can't measure distances right now. Pick an outlet below instead.") });
      return;
    }
    setLocating(true);
    setNotice({ tone: "info", text: tr(lang, "Finding the closest outlet...") });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let best = withCoords[0];
        let bestKm = Infinity;
        for (const o of withCoords) {
          const km = haversineKm(latitude, longitude, o.lat as number, o.lng as number);
          if (km < bestKm) {
            best = o;
            bestKm = km;
          }
        }
        setSlug(best.slug);
        setLocating(false);
        setNotice({
          tone: "ok",
          text: tr(lang, "Closest to you: {name}, about {km} km away.", { name: best.name, km: bestKm < 10 ? bestKm.toFixed(1) : Math.round(bestKm) }),
        });
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setNotice({ tone: "info", text: tr(lang, "No worries, location is off. Pick your outlet below instead.") });
        } else if (err.code === err.TIMEOUT) {
          setNotice({ tone: "info", text: tr(lang, "That took too long. Try again, or pick an outlet below.") });
        } else {
          setNotice({ tone: "info", text: tr(lang, "We couldn't work out where you are. Pick an outlet below instead.") });
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  return (
    <section
      ref={ref}
      id="exit"
      data-station="exit"
      data-sticky
      aria-labelledby="exit-title"
      className="scene-exit ground-deep relative"
    >
      <div data-stage className="scene-stage-md relative flex items-center pb-action-bar pt-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] md:gap-12 md:pt-8 md:pb-28 lg:gap-20">
          {/* Heading */}
          <div>
            <p className="mb-4 inline-flex -skew-x-6 rounded-md bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-ink sm:text-sm">
              <span className="skew-x-6">{tr(lang, "Exit gate")}</span>
            </p>
            <h2
              id="exit-title"
              className="text-[clamp(3.4rem,11vw,8.5rem)] font-black leading-[0.86] tracking-[-0.02em]"
            >
              {tr(lang, "Ready for a")} <span className="text-sun">{tr(lang, "clean car?")}</span>
            </h2>
            <div aria-hidden className="lane-dash mt-6 h-1 w-40 text-sun/70 md:mt-8 md:w-56" />
            <p className="mt-5 max-w-sm text-lg font-semibold leading-snug text-white/90 md:text-xl">
              {tr(lang, "Take your ticket, find your nearest outlet, then roll in.")}
            </p>
          </div>

          {/* Ticket machine */}
          <div className="mx-auto w-full max-w-[30rem]">
            {/* The slot bar: dark, wider than the ticket, sits over its top edge */}
            <div className="relative z-20 flex h-10 items-center justify-between gap-3 rounded-xl bg-night px-4 ring-1 ring-white/15">
              <span className="whitespace-nowrap text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-white/70">
                {tr(lang, "Take ticket")}
              </span>
              <span aria-hidden className="h-2.5 min-w-0 flex-1 rounded-full bg-black ring-1 ring-white/10" />
              <span aria-hidden className="flex gap-1.5">
                <span className="size-2 rounded-full bg-rain-red" />
                <span className="size-2 rounded-full bg-rain-yellow" />
                <span className="size-2 rounded-full bg-success" />
              </span>
            </div>

            {/* Clip: the ticket only shows below the slot, so it emerges from it */}
            <div className="relative z-10 -mt-5 px-3 pt-5 [clip-path:inset(0_-3rem_-5rem_-3rem)]">
              <div data-ticket className="drop-shadow-[0_24px_28px_rgb(6_12_29/0.5)]">
                <div className="bg-paper paper-grain tear-bottom px-5 pb-9 pt-5 text-brand-ink sm:px-6">
                  <div className="text-center">
                    <p className="font-display text-3xl font-black italic leading-none tracking-[0.02em]">
                      SPEEDY CAR WASH
                    </p>
                    <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.22em] text-muted">
                      {tr(lang, "Wash ticket")}
                    </p>
                  </div>

                  <div aria-hidden className="lane-dash my-3 h-0.5 text-brand-ink/40" />

                  <div className="space-y-1.5">
                    <Row label={tr(lang, "Wash time")} value={tr(lang, "about 4:00")} />
                    <Row label={tr(lang, "Normal Wash")} value={tr(lang, "from RM{price}", { price })} />
                    <Row label={tr(lang, "Open")} value={lang === "en" ? settings.hours.replace(" - ", " to ") : trHours(lang, settings.hours)} />
                  </div>

                  <div aria-hidden className="lane-dash my-3 h-0.5 text-brand-ink/40" />

                  {/* Nearest outlet */}
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
                      {tr(lang, "Nearest outlet")}
                    </p>
                    <button
                      type="button"
                      onClick={findNearest}
                      disabled={locating}
                      className="mt-2 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 text-base font-bold text-white transition-colors hover:bg-brand-deep disabled:cursor-wait disabled:opacity-80"
                    >
                      <LocateFixed size={18} aria-hidden />
                      {tr(lang, locating ? "Finding..." : "Find my nearest")}
                    </button>
                    <p
                      role="status"
                      aria-live="polite"
                      className={`min-h-0 text-sm leading-snug ${notice ? "mt-2" : ""} ${
                        notice?.tone === "ok" ? "font-semibold text-success" : "text-muted"
                      }`}
                    >
                      {notice?.text}
                    </p>

                    <label htmlFor={selectId} className="mt-2 block text-sm font-semibold text-muted">
                      {tr(lang, "Or choose an outlet")}
                    </label>
                    <select
                      id={selectId}
                      value={slug}
                      onChange={(e) => {
                        setSlug(e.target.value);
                        setNotice(null);
                      }}
                      className="mt-1 min-h-11 w-full cursor-pointer rounded-xl border-2 border-brand-line bg-white px-3 text-base font-semibold text-brand-ink"
                    >
                      <option value="">{tr(lang, "Choose an outlet")}</option>
                      {outlets.map((o) => (
                        <option key={o.slug} value={o.slug}>
                          {o.name}
                        </option>
                      ))}
                    </select>

                    {chosen && (
                      <div className="mt-3 rounded-xl border-2 border-dashed border-brand-ink/30 p-3">
                        <p className="font-display text-2xl font-black italic leading-none">
                          {chosen.name}
                        </p>
                        <p className="mt-1 text-sm leading-snug text-muted">{shortAddress(chosen.address)}</p>
                        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                          <a
                            href={chosen.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-brand underline"
                          >
                            <MapPin size={16} aria-hidden />
                            {tr(lang, "Open in Maps")}
                          </a>
                          <a
                            href={chosen.phoneTel}
                            className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-brand underline"
                          >
                            <Phone size={16} aria-hidden />
                            {tr(lang, "Call {name}", { name: chosen.name })}
                            <span className="num font-semibold text-muted no-underline">
                              {chosen.phoneDisplay}
                            </span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <div aria-hidden className="lane-dash my-3 h-0.5 text-brand-ink/40" />

                  {/* Calls to action */}
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <Button
                      href={settings.whatsappUrl}
                      variant="sun"
                      icon={<MessageCircle size={20} aria-hidden />}
                      className="flex-1 px-3"
                    >
                      {tr(lang, "WhatsApp us")}
                    </Button>
                    <CallChooser
                      lines={callLines}
                      support={{ display: settings.whatsappDisplay, url: settings.whatsappUrl }}
                      className="inline-flex min-h-12 flex-1 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-brand px-3 text-base font-bold tracking-[0.01em] text-brand transition-colors duration-150 hover:bg-brand hover:text-white"
                    >
                      <Phone size={20} aria-hidden />
                      {tr(lang, "Call an outlet")}
                    </CallChooser>
                  </div>

                  <div className="mt-4 text-center">
                    <p lang={lang === "zh" ? "zh-Hans" : "ms"} className="font-display text-xl font-black italic leading-tight">
                      {tr(lang, "Cepat, Murah & Bersih.")}
                    </p>
                    <p lang={lang === "zh" ? "zh-Hans" : "ms"} className="mt-0.5 text-sm font-bold text-muted">
                      {tr(lang, "Jumpa lagi!")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
