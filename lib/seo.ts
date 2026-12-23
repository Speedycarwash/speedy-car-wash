// LOCKED INTERFACE (SEO session). Site URL, hreflang alternates and Schema.org builders.
// All JSON-LD on the site is built here and rendered with <JsonLd> (components/seo/JsonLd.tsx).
import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";
import type { Outlet, ServicePrice, Settings } from "./types";
import { img } from "./images";

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL on Vercel; defaults to the real domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://speedycarwash.com.my").replace(
  /\/$/,
  "",
);

export const ORG_ID = `${SITE_URL}/#org`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BRAND = "Speedy Car Wash";
export const BRAND_DESCRIPTION =
  "Speedy Car Wash, affordable drive-thru car wash in Sabah since 2015, 6 outlets, from RM9.";

/** Absolute URL for a site path ("/outlets/likas/" -> "https://.../outlets/likas/"). */
export function abs(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export type Lang = "en" | "ms" | "zh";
export const HREFLANG: Record<Lang, string> = { en: "en-MY", ms: "ms-MY", zh: "zh-Hans-MY" };

/**
 * Metadata `alternates` for a page that may exist in both languages.
 * Pass the path of each language version that exists; `self` is this page's language.
 *   alternatesFor("en", { en: "/outlets/likas/", ms: "/ms/cawangan/likas/" })
 */
export function alternatesFor(
  self: Lang,
  paths: Partial<Record<Lang, string>>,
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const lang of ["en", "ms", "zh"] as const) {
    const p = paths[lang];
    if (p) languages[HREFLANG[lang]] = abs(p);
  }
  const xDefault = paths.en ?? paths.ms;
  if (xDefault && Object.keys(languages).length > 1) languages["x-default"] = abs(xDefault);
  return { canonical: abs(paths[self] ?? "/"), languages };
}

// ---------- Schema.org builders ----------

type Json = Record<string, unknown>;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** "Daily 8AM - 8PM" -> opens/closes in 24h. Falls back to 08:00-20:00. */
function parseHours(hours: string): { opens: string; closes: string } {
  const m = hours.match(/(\d{1,2})\s*(AM|PM)\s*[-–to]+\s*(\d{1,2})\s*(AM|PM)/i);
  if (!m) return { opens: "08:00", closes: "20:00" };
  const to24 = (h: string, ap: string) => {
    let n = Number(h) % 12;
    if (ap.toUpperCase() === "PM") n += 12;
    return `${String(n).padStart(2, "0")}:00`;
  };
  return { opens: to24(m[1], m[2]), closes: to24(m[3], m[4]) };
}

/** "+60122347263" from "tel:+60122347263". */
const e164 = (tel: string) => tel.replace(/^tel:/, "");

export function organizationSchema(settings: Settings, outlets: Outlet[] = []): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: BRAND,
    alternateName: ["Speedy Car Wash KK", "Speedy Car Wash Sabah"],
    legalName: settings.companyName,
    url: `${SITE_URL}/`,
    logo: abs(img("logo-square")),
    description: BRAND_DESCRIPTION,
    foundingDate: String(settings.foundedYear),
    email: settings.email,
    telephone: "+60165835885",
    areaServed: { "@type": "State", name: "Sabah" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+60165835885",
        contactOption: "WhatsApp",
        availableLanguage: ["en", "ms"],
        url: settings.whatsappUrl,
      },
    ],
    sameAs: [
      settings.facebookUrl,
      settings.instagramUrl,
      settings.tiktokUrl,
      "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash",
      "https://apps.apple.com/my/app/speedy-car-wash/id1565298898",
      ...outlets.map((o) => o.mapsUrl),
    ],
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BRAND,
    inLanguage: ["en-MY", "ms-MY"],
    publisher: { "@id": ORG_ID },
  };
}

/** Plain-number wash prices for an OfferCatalog (only rows with a numeric amount). */
function offerCatalog(prices: ServicePrice[], lang: Lang): Json | undefined {
  const rows = prices.filter((p) => p.amount !== null && ["car-wash", "vacuum", "motor"].includes(p.category));
  if (!rows.length) return undefined;
  return {
    "@type": "OfferCatalog",
    name: lang === "ms" ? "Harga cuci kereta" : lang === "zh" ? "洗车价格" : "Car wash prices",
    itemListElement: rows.map((p) => ({
      "@type": "Offer",
      price: p.amount,
      priceCurrency: "MYR",
      itemOffered: { "@type": "Service", name: p.name },
    })),
  };
}

/** One outlet as an AutoWash branch of the organization. `path` is the outlet page path. */
export function outletSchema(o: Outlet, prices: ServicePrice[], path: string, lang: Lang = "en"): Json {
  const { opens, closes } = parseHours(o.hours);
  const amounts = prices.map((p) => p.amount).filter((a): a is number => a !== null);
  const schema: Json = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    "@id": `${abs(`/outlets/${o.slug}/`)}#location`,
    name: `${BRAND} ${o.name}`,
    branchOf: { "@id": ORG_ID },
    url: abs(path),
    image: abs(img(o.image)),
    telephone: e164(o.phoneTel),
    address: {
      "@type": "PostalAddress",
      streetAddress: o.address.split(",").slice(0, -2).join(",").trim() || o.address,
      addressLocality: o.name,
      addressRegion: "Sabah",
      postalCode: o.address.match(/\b(\d{5})\b/)?.[1],
      addressCountry: "MY",
    },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS, opens, closes }],
    priceRange: amounts.length ? `RM${Math.min(...amounts)}-RM${Math.max(...amounts)}` : "RM",
    currenciesAccepted: "MYR",
    paymentAccepted: "Cash, QR payment, Speedy app, e-wallets",
    hasMap: o.mapsUrl,
    sameAs: [o.mapsUrl],
    areaServed: { "@type": "City", name: o.name },
  };
  if (o.lat !== null && o.lng !== null) {
    schema.geo = { "@type": "GeoCoordinates", latitude: o.lat, longitude: o.lng };
  }
  const catalog = offerCatalog(prices, lang);
  if (catalog) schema.hasOfferCatalog = catalog;
  return schema;
}

/** Breadcrumbs: [{ name: "Home", path: "/" }, { name: "Outlets", path: "/outlets/" }, ...] */
/** Plain text of a JSX answer (links and spans flattened), for schema text fields. */
export function plainText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children);
  return "";
}

/** FAQPage for the FAQ pages. Google no longer shows FAQ rich results for most sites,
 * but Bing and AI answer engines still read the question/answer pairs. */
export function faqSchema(items: { q: string; a: ReactNode }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(it.a).replace(/\s+/g, " ").trim() },
    })),
  };
}

/** The Speedy customer app (free on both stores). No rating markup on purpose. */
export function mobileAppSchema(storeUrls: string[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Speedy Car Wash",
    operatingSystem: "iOS, Android",
    applicationCategory: "BusinessApplication",
    offers: { "@type": "Offer", price: 0, priceCurrency: "MYR" },
    downloadUrl: storeUrls,
    publisher: { "@id": ORG_ID },
  };
}

/** One service page: a Service offered by the organization in Sabah, with the prices that have a fixed amount. */
export function serviceSchema(s: {
  name: string;
  description: string;
  path: string;
  lang: Lang;
  offers: { name: string; price: number }[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    inLanguage: HREFLANG[s.lang],
    serviceType: s.name,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "State", name: "Sabah" },
    ...(s.offers.length
      ? {
          offers: s.offers.map((o) => ({
            "@type": "Offer",
            name: o.name,
            price: o.price,
            priceCurrency: "MYR",
          })),
        }
      : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  lang: Lang;
  hero: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: abs(post.path),
    mainEntityOfPage: abs(post.path),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: HREFLANG[post.lang],
    image: abs(img(post.hero)),
    author: { "@type": "Organization", name: `${BRAND} team`, url: abs("/about-us/") },
    publisher: { "@id": ORG_ID },
  };
}
