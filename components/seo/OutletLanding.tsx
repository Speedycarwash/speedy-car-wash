// Shared outlet landing page (EN: /outlets/<slug>/, MS: /ms/cawangan/<slug>/).
// All copy lives in content/outlets/{en,ms}.json: a `ui` block of shared strings with {tokens}
// and an `outlets.<slug>` block of per-outlet prose. Nothing is invented here: facts come from
// the Outlet record, the price list and the JSON copy.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Navigation, Phone, Zap } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceLinks } from "@/components/seo/ServiceLinks";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { img, imgPosition } from "@/lib/images";
import { LANG_LABEL, ROUTES, t } from "@/lib/i18n";
import { HREFLANG, alternatesFor, breadcrumbSchema, outletSchema, type Lang } from "@/lib/seo";
import type { Outlet, ServicePrice, Settings } from "@/lib/types";
import enCopy from "@/content/outlets/en.json";
import msCopy from "@/content/outlets/ms.json";
import zhCopy from "@/content/outlets/zh.json";

type Vars = Record<string, string | number>;

interface OutletCopy {
  area: string;
  intro: string;
  paragraphs: string[];
  nearbyOrder?: string[];
  whereA?: string;
}

interface Ui {
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  factsTitle: string;
  hoursValue: string;
  photoAlt: string;
  mapTitle: string;
  aboutTitle: string;
  pricesTitle: string;
  pricesIntro: string;
  normalWash: string;
  rainbowWash: string;
  vacuum: string;
  small: string;
  big: string;
  getTitle: string;
  get: { h: string; p: string }[];
  getExpress: { h: string; p: string };
  expressBadge: string;
  nearbyIntro: string;
  nearbyNoDist: string;
  kmAway: string;
  viewOutlet: string;
  faq: { q: string; a: string }[];
  faqSister: string;
  faqExpressQ: string;
  faqExpressYes: string;
  faqExpressNo: string;
  faqExpressNoDist: string;
  faqWhereQ: string;
  faqWhereA: string;
}

interface CopyFile {
  ui: Ui;
  outlets: Record<string, OutletCopy>;
}

const COPY: Record<Lang, CopyFile> = {
  en: enCopy as unknown as CopyFile,
  ms: msCopy as unknown as CopyFile,
  zh: zhCopy as unknown as CopyFile,
};

/** Replace {token} placeholders. Unknown tokens are left as they are. */
function fill(text: string, vars: Vars): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function hasOutletCopy(lang: Lang, slug: string): boolean {
  return Boolean(COPY[lang].outlets[slug]);
}

/** Title, description and alternates for an outlet page. */
export function outletMetadata(lang: Lang, outlet: Outlet): Metadata {
  const { ui, outlets } = COPY[lang];
  const copy = outlets[outlet.slug];
  const vars: Vars = { name: outlet.name, area: copy.area, phone: outlet.phoneDisplay };
  const title = fill(ui.title, vars);
  const description = fill(ui.description, vars);
  const en = ROUTES.en.outlet(outlet.slug);
  const ms = ROUTES.ms.outlet(outlet.slug);
  const zh = ROUTES.zh.outlet(outlet.slug);
  return {
    title,
    description,
    alternates: alternatesFor(lang, { en, ms, zh }),
    openGraph: {
      siteName: "Speedy Car Wash",
      type: "website",
      locale: lang === "ms" ? "ms_MY" : lang === "zh" ? "zh_CN" : "en_MY",
      title,
      description,
      url: lang === "ms" ? ms : lang === "zh" ? zh : en,
      ...(lang !== "en"
        ? { images: [{ url: img(outlet.image), alt: `Speedy Car Wash ${outlet.name}` }] }
        : {}),
    },
  };
}

function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

type Near = { outlet: Outlet; km: number | null };

/** Other outlets by straight-line distance. Outlets without coordinates go last, with no distance. */
function nearbyOutlets(outlet: Outlet, all: Outlet[], order?: string[]): Near[] {
  const others = all.filter((o) => o.slug !== outlet.slug);
  if (outlet.lat === null || outlet.lng === null) {
    const pos = (o: Outlet) => {
      const i = order?.indexOf(o.slug) ?? -1;
      return i === -1 ? 1000 + o.sort : i;
    };
    return others.sort((a, b) => pos(a) - pos(b)).map((o) => ({ outlet: o, km: null }));
  }
  const here = { lat: outlet.lat, lng: outlet.lng };
  const withKm = others.map((o) => ({
    outlet: o,
    km: o.lat !== null && o.lng !== null ? haversineKm(here, { lat: o.lat, lng: o.lng }) : null,
  }));
  return withKm.sort((a, b) => {
    if (a.km === null && b.km === null) return a.outlet.sort - b.outlet.sort;
    if (a.km === null) return 1;
    if (b.km === null) return -1;
    return a.km - b.km;
  });
}

function findPrice(prices: ServicePrice[], id: string, nameRe: RegExp): string {
  const p = prices.find((x) => x.id === id) ?? prices.find((x) => nameRe.test(x.name));
  return p?.price ?? "";
}

// Nearby places from OpenStreetMap, within about 1.2 km of each outlet pin (checked December 2026).
const LANDMARKS: Record<string, string[]> = {
  putatan: ["Bataras Hypermarket", "Burger King", "Tamu Putatan"],
  likas: ["SM Shan Tao", "SRJK St James", "SMK Likas"],
  kepayan: ["99 Speedmart", "Millennium Centre", "SK Kepayan"],
  tuaran: ["Shell", "99 Speedmart", "Hospital Tuaran"],
  penampang: ["SJK Yue Min", "Petronas", "ITCC Mall"],
  telipok: ["99 Speedmart", "Bataras", "SMK St. Peter Telipok"],
};
const NEARBY_LABEL: Record<Lang, string> = { en: "Nearby", ms: "Berdekatan", zh: "附近地标" };

type Props = {
  lang: Lang;
  outlet: Outlet;
  outlets: Outlet[];
  prices: ServicePrice[];
  settings: Settings;
};

export function OutletLanding({ lang, outlet, outlets, prices, settings }: Props) {
  const { ui, outlets: perOutlet } = COPY[lang];
  const copy = perOutlet[outlet.slug];
  const L = t(lang);
  const R = ROUTES[lang];
  const others = (["en", "ms", "zh"] as const).filter((l) => l !== lang);
  const path = R.outlet(outlet.slug);

  const nearby = nearbyOutlets(outlet, outlets, copy.nearbyOrder);
  const sisters = outlets
    .filter((o) => o.slug !== outlet.slug && o.phoneTel === outlet.phoneTel)
    .map((o) => o.name);
  const nearest = nearby[0];
  const likas = nearby.find((n) => n.outlet.slug === "likas");

  const vars: Vars = {
    name: outlet.name,
    area: copy.area,
    address: outlet.address,
    phone: outlet.phoneDisplay,
    wa: settings.whatsappDisplay,
    rating: settings.googleRating,
    reviews: settings.googleReviewCount,
    normalSmall: findPrice(prices, "normal-wash-small-car", /^normal wash small/i),
    normalBig: findPrice(prices, "normal-wash-big-car", /^normal wash big/i),
    rainbowSmall: findPrice(prices, "rainbow-wash-small-car", /rainbow.*small/i),
    rainbowBig: findPrice(prices, "rainbow-wash-big-car", /rainbow.*big/i),
    vacSmall: findPrice(prices, "vacuum-small-car", /vacuum small/i),
    vacBig: findPrice(prices, "vacuum-big-car", /vacuum big/i),
    nearest: nearest ? nearest.outlet.name : "",
    nearestKm: nearest?.km != null ? nearest.km.toFixed(1) : "",
    sisterLine: sisters.length
      ? fill(ui.faqSister, { sister: sisters.join(lang === "ms" ? " dan " : lang === "zh" ? "、" : " and "), name: outlet.name })
      : "",
  };

  const expressAnswer = outlet.expressLane
    ? ui.faqExpressYes
    : likas?.km != null
      ? ui.faqExpressNoDist
      : ui.faqExpressNo;
  const faq = [
    ...ui.faq,
    { q: ui.faqExpressQ, a: expressAnswer },
    { q: ui.faqWhereQ, a: copy.whereA ?? ui.faqWhereA },
  ].map((f) => ({
    q: fill(f.q, vars),
    a: fill(f.a, { ...vars, likasKm: likas?.km != null ? likas.km.toFixed(1) : "" }),
  }));

  const priceGroups = [
    { title: ui.normalWash, small: vars.normalSmall, big: vars.normalBig },
    { title: ui.rainbowWash, small: vars.rainbowSmall, big: vars.rainbowBig },
    { title: ui.vacuum, small: vars.vacSmall, big: vars.vacBig },
  ];

  const getItems = [...ui.get, ...(outlet.expressLane ? [ui.getExpress] : [])];
  const hasMap = outlet.lat !== null && outlet.lng !== null;
  const card =
    "rounded-(--radius-card) border border-brand-line bg-foam p-6 shadow-card";

  return (
    <div lang={lang === "en" ? undefined : lang === "zh" ? "zh-Hans" : lang}>
      <JsonLd
        data={[
          outletSchema(outlet, prices, path, lang),
          breadcrumbSchema([
            { name: L.home, path: R.home },
            { name: L.outlets, path: R.outlets },
            { name: outlet.name, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={fill(ui.eyebrow, vars)}
        title={fill(ui.h1, vars)}
        intro={fill(copy.intro, vars)}
      >
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {others.map((o) => (
            <Link
              key={o}
              href={ROUTES[o].outlet(outlet.slug)}
              hrefLang={HREFLANG[o]}
              lang={o}
              className="inline-block text-sm font-semibold text-sun underline underline-offset-4"
            >
              {LANG_LABEL[o]}
            </Link>
          ))}
        </div>
      </PageHero>

      <Section title={fill(ui.factsTitle, vars)}>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-(--radius-card) border border-brand-line bg-brand-soft p-6 shadow-card md:p-8">
            <dl className="space-y-5">
              <div className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wider text-muted">{L.address}</dt>
                  <dd className="mt-1 text-lg">{outlet.address}</dd>
                  {LANDMARKS[outlet.slug] && (
                    <dd className="mt-1 text-base text-muted">
                      {NEARBY_LABEL[lang]}: {LANDMARKS[outlet.slug].join(", ")}
                    </dd>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <Clock aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wider text-muted">{L.hours}</dt>
                  <dd className="mt-1 text-lg">{ui.hoursValue}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wider text-muted">{L.phone}</dt>
                  <dd className="mt-1 text-lg">
                    <a href={outlet.phoneTel} className="font-semibold text-brand underline underline-offset-4">
                      {outlet.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            {outlet.expressLane && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-bold text-brand-ink shadow-card">
                <Zap aria-hidden className="size-4" />
                {ui.expressBadge}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={outlet.phoneTel} variant="sun" icon={<Phone aria-hidden className="size-5" />}>
                {L.callOutlet}: {outlet.phoneDisplay}
              </Button>
              <Button
                href={settings.whatsappUrl}
                variant="brand"
                icon={<MessageCircle aria-hidden className="size-5" />}
              >
                {L.whatsappCs}
              </Button>
              <Button href={outlet.mapsUrl} variant="outline" icon={<MapPin aria-hidden className="size-5" />}>
                {L.googleMaps}
              </Button>
              {outlet.wazeUrl && (
                <Button href={outlet.wazeUrl} variant="outline" icon={<Navigation aria-hidden className="size-5" />}>
                  {L.waze}
                </Button>
              )}
            </div>
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-(--radius-card) shadow-card lg:min-h-full">
            <Image
              src={img(outlet.image)}
              alt={fill(ui.photoAlt, vars)}
              fill
              sizes="(min-width: 1024px) 1120px, 100vw"
              quality={90}
              style={{ objectPosition: imgPosition(outlet.image) }}
              className="object-cover"
            />
          </div>
        </div>

        {hasMap && (
          <div className="mt-8 overflow-hidden rounded-(--radius-card) border border-brand-line shadow-card">
            <iframe
              src={`https://www.google.com/maps?q=${outlet.lat},${outlet.lng}&z=15&output=embed`}
              title={fill(ui.mapTitle, vars)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 md:h-96"
            />
          </div>
        )}
      </Section>

      <Section tone="soft" title={fill(ui.aboutTitle, vars)}>
        <div className="max-w-3xl space-y-5 text-lg">
          {copy.paragraphs.map((p, i) => (
            <p key={i}>{fill(p, vars)}</p>
          ))}
        </div>
      </Section>

      <Section title={fill(ui.pricesTitle, vars)} intro={ui.pricesIntro}>
        <div className="grid gap-5 md:grid-cols-3">
          {priceGroups.map((g) => (
            <div key={g.title} className={card}>
              <h3 className="text-3xl">{g.title}</h3>
              <dl className="mt-4 space-y-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-brand-line pb-3">
                  <dt>{ui.small}</dt>
                  <dd className="font-display text-3xl font-extrabold italic text-brand">{g.small}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt>{ui.big}</dt>
                  <dd className="font-display text-3xl font-extrabold italic text-brand">{g.big}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <ServiceLinks
            lang={lang}
            slugs={["normal-car-wash", "rainbow-wash", "vacuum", ...(outlet.expressLane ? ["express-lane"] : [])]}
          />
        </div>
        <div className="mt-6">
          <Button href={R.prices} variant="brand">
            {L.seeAllPrices}
          </Button>
        </div>
      </Section>

      <Section tone="soft" title={fill(ui.getTitle, vars)}>
        <ul className="grid gap-5 md:grid-cols-2">
          {getItems.map((item) => (
            <li key={item.h} className={card}>
              <h3 className="text-2xl">{item.h}</h3>
              <p className="mt-2 text-muted">{fill(item.p, vars)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title={L.relatedOutlets}
        intro={fill(hasMap ? ui.nearbyIntro : ui.nearbyNoDist, vars)}
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {nearby.map(({ outlet: o, km }) => (
            <li key={o.slug}>
              <Link
                href={R.outlet(o.slug)}
                className={`${card} block h-full transition-shadow hover:shadow-lift`}
              >
                <span className="font-display text-3xl font-extrabold italic text-brand-ink">
                  Speedy Car Wash {o.name}
                </span>
                {km !== null && (
                  <span className="mt-2 block text-muted">{fill(ui.kmAway, { km: km.toFixed(1) })}</span>
                )}
                <span className="mt-1 block text-sm text-muted">{o.address}</span>
                <span className="mt-4 block font-semibold text-brand underline underline-offset-4">
                  {ui.viewOutlet}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={L.questions}>
        <div className="grid gap-5 md:grid-cols-2">
          {faq.map((f) => (
            <div key={f.q} className={card}>
              <h3 className="text-2xl">{f.q}</h3>
              <p className="mt-2 text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
