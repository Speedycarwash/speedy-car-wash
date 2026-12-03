// LOCKED INTERFACE - shared by every page. Do not change without the orchestrator.
// All images are referenced by KEY (e.g. "outlet-likas"); resolve with img(key) from lib/images.ts.

export type PriceCategory =
  | "car-wash"
  | "motor"
  | "vacuum"
  | "other"
  | "add-on"
  | "retail"
  | "battery";

export interface Outlet {
  slug: string; // "penampang"
  name: string; // "Penampang"
  address: string;
  lat: number | null;
  lng: number | null;
  mapsUrl: string;
  wazeUrl: string | null;
  hours: string; // "Daily 8AM - 8PM"
  image: string; // image key
  expressLane: boolean;
  phoneDisplay: string; // outlet call line, e.g. "012-234 7263"
  phoneTel: string; // "tel:+60122347263"
  sort: number;
}

export interface ServicePrice {
  id: string; // stable slug, e.g. "normal-wash-small"
  category: PriceCategory;
  name: string; // "Normal Wash Small Car"
  price: string; // display text: "RM9", "from RM220", "Call to enquire"
  amount: number | null; // numeric RM value when the price is a plain number, else null
  sort: number;
}

export interface ServiceInfo {
  slug: string; // "rainbow-wash"
  name: string;
  description: string;
  image: string; // image key
  sort: number;
}

export interface Promotion {
  id: string;
  kind: "service" | "product";
  item: string;
  normalPrice: string; // "RM12"
  memberPrice: string; // "RM10"
  sort: number;
}

export interface Review {
  id: string;
  author: string;
  date: string; // ISO date "2019-03-23"
  text: string;
  featured: boolean; // only featured reviews are shown on the site
  sort: number;
}

export interface Settings {
  whatsappUrl: string; // customer service WhatsApp, "https://wa.me/60165835885"
  whatsappDisplay: string; // "016-583 5885" (customer service: WhatsApp and calls)
  email: string;
  hours: string; // "Daily 8AM - 8PM"
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  googleRating: number; // 4.1
  googleReviewCount: number; // 156
  googleReviewsUrl: string;
  googleWriteReviewUrl: string;
  appStoreUrl: string | null; // app section hidden while both are null
  playStoreUrl: string | null;
  companyName: string; // "Speedy Seven Sdn. Bhd."
  companyReg: string; // "201801001423 (1263436-P)"
  foundedYear: number; // 2015
}

export interface SiteContent {
  outlets: Outlet[];
  prices: ServicePrice[];
  services: ServiceInfo[];
  promotions: Promotion[];
  reviews: Review[];
  settings: Settings;
}

/** One phone line shared by one or more outlets (calls go to outlets, not head office). */
export interface CallLine {
  label: string; // "Penampang & Likas"
  display: string; // "012-234 7263"
  tel: string; // "tel:+60122347263"
}
