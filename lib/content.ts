// LOCKED INTERFACE - server-only data access. Pages call getContent().
// Reads from Supabase (cached ~5 min); falls back to content/fallback.json if Supabase
// is not configured or errors, so the site never renders empty.
import "server-only";
import { cacheLife } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import fallback from "@/content/fallback.json";
import type {
  Outlet,
  Promotion,
  Review,
  ServiceInfo,
  ServicePrice,
  Settings,
  SiteContent,
} from "./types";

const FALLBACK = fallback as SiteContent;

type Row = Record<string, unknown>;

// Map pins for outlets whose database row has no coordinates yet (from their Google Maps listing).
const PINS: Record<string, [number, number]> = { telipok: [6.078881, 116.1888776] };

function mapOutlet(r: Row): Outlet {
  return {
    slug: r.slug as string,
    name: r.name as string,
    address: r.address as string,
    lat: (r.lat as number | null) ?? PINS[r.slug as string]?.[0] ?? null,
    lng: (r.lng as number | null) ?? PINS[r.slug as string]?.[1] ?? null,
    mapsUrl: r.maps_url as string,
    wazeUrl: (r.waze_url as string | null) ?? null,
    hours: r.hours as string,
    image: r.image as string,
    expressLane: Boolean(r.express_lane),
    phoneDisplay: r.phone_display as string,
    phoneTel: r.phone_tel as string,
    sort: r.sort as number,
  };
}

function mapPrice(r: Row): ServicePrice {
  return {
    id: r.id as string,
    category: r.category as ServicePrice["category"],
    name: r.name as string,
    price: r.price as string,
    amount: r.amount === null || r.amount === undefined ? null : Number(r.amount),
    sort: r.sort as number,
  };
}

function mapService(r: Row): ServiceInfo {
  return {
    slug: r.slug as string,
    name: r.name as string,
    description: r.description as string,
    image: r.image as string,
    sort: r.sort as number,
  };
}

function mapPromotion(r: Row): Promotion {
  return {
    id: r.id as string,
    kind: r.kind as Promotion["kind"],
    item: r.item as string,
    normalPrice: r.normal_price as string,
    memberPrice: r.member_price as string,
    sort: r.sort as number,
  };
}

function mapReview(r: Row): Review {
  return {
    id: r.id as string,
    author: r.author as string,
    date: r.review_date as string,
    text: r.text as string,
    featured: Boolean(r.featured),
    sort: r.sort as number,
  };
}

function mapSettings(rows: Row[]): Settings {
  const kv = Object.fromEntries(
    rows.map((r) => [r.key as string, (r.value as string | null) ?? null]),
  );
  const s = FALLBACK.settings;
  const str = (k: string, d: string) => (kv[k] ?? d) as string;
  return {
    whatsappUrl: str("whatsapp_url", s.whatsappUrl),
    whatsappDisplay: str("whatsapp_display", s.whatsappDisplay),
    email: str("email", s.email),
    hours: str("hours", s.hours),
    facebookUrl: str("facebook_url", s.facebookUrl),
    instagramUrl: str("instagram_url", s.instagramUrl),
    tiktokUrl: str("tiktok_url", s.tiktokUrl),
    googleRating: Number(kv.google_rating ?? s.googleRating),
    googleReviewCount: Number(kv.google_review_count ?? s.googleReviewCount),
    googleReviewsUrl: str("google_reviews_url", s.googleReviewsUrl),
    googleWriteReviewUrl: str("google_write_review_url", s.googleWriteReviewUrl),
    appStoreUrl: kv.app_store_url ?? null,
    playStoreUrl: kv.play_store_url ?? null,
    companyName: str("company_name", s.companyName),
    companyReg: str("company_reg", s.companyReg),
    foundedYear: Number(kv.founded_year ?? s.foundedYear),
  };
}

// Services and products that have been discontinued. Dropped here so they disappear even if a row is still in the database.
const DISCONTINUED_PRICE_IDS = new Set(["iron-remover", "car-soft-wiper"]);
const DISCONTINUED_PROMOTION_IDS = new Set(["product-car-soft-wiper"]);

export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn("[content] SUPABASE_URL/SUPABASE_ANON_KEY not set; serving fallback content");
    return FALLBACK;
  }

  try {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const [outlets, prices, services, promotions, reviews, settings] = await Promise.all([
      db.from("outlets").select("*").order("sort"),
      db.from("service_prices").select("*").order("sort"),
      db.from("service_info").select("*").order("sort"),
      db.from("promotions").select("*").order("sort"),
      db.from("reviews").select("*").order("sort"),
      db.from("settings").select("*"),
    ]);
    const failed = [outlets, prices, services, promotions, reviews, settings].find(
      (r) => r.error,
    );
    if (failed?.error || !outlets.data?.length || !prices.data?.length) {
      console.error("[content] Supabase read failed, using fallback:", failed?.error?.message);
      return FALLBACK;
    }
    return {
      outlets: (outlets.data as Row[]).map(mapOutlet),
      prices: (prices.data as Row[]).map(mapPrice).filter((p) => !DISCONTINUED_PRICE_IDS.has(p.id)),
      services: ((services.data ?? []) as Row[]).map(mapService),
      promotions: ((promotions.data ?? []) as Row[])
        .map(mapPromotion)
        .filter((p) => !DISCONTINUED_PROMOTION_IDS.has(p.id)),
      reviews: ((reviews.data ?? []) as Row[]).map(mapReview),
      settings: mapSettings((settings.data ?? []) as Row[]),
    };
  } catch (e) {
    console.error("[content] Supabase unreachable, using fallback:", e);
    return FALLBACK;
  }
}
