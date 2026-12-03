// One design, three languages: components keep their English wording in place and look up
// the Malay or Chinese version here. A string with no entry stays in English.
import type { Lang } from "../seo";
import { HOME } from "./home";
import { LAYOUT } from "./layout";
import { OUTLETS } from "./outlets";
import { PAGES } from "./pages";

const TABLE: Record<string, [string, string]> = {
  ...PAGES,
  ...HOME,
  ...OUTLETS,
  ...LAYOUT,
};

export function tr(lang: Lang, en: string, vars?: Record<string, string | number>): string {
  const found = lang === "en" ? en : (TABLE[en]?.[lang === "ms" ? 0 : 1] ?? en);
  return vars ? found.replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m)) : found;
}

/** Value for the HTML lang attribute. */
export const htmlLang = (lang: Lang) => (lang === "zh" ? "zh-Hans" : lang);

/** The settings "hours" text, e.g. "Open daily 8AM - 8PM", in the page language. */
export function trHours(lang: Lang, hours: string): string {
  if (lang === "ms") return hours.replace(/open daily/i, "Buka setiap hari").replace(/^daily/i, "Setiap hari").replace(/daily/i, "setiap hari").replace(/AM/g, " pagi").replace(/PM/g, " malam").replace(/\bto\b/i, "hingga");
  if (lang === "zh") return hours.replace(/open daily/i, "每日营业").replace(/daily/i, "每日").replace(/(\d+(?::\d+)?)\s*AM/gi, "早上$1点").replace(/(\d+(?::\d+)?)\s*PM/gi, "晚上$1点").replace(/\bto\b/i, "至");
  return hours;
}
