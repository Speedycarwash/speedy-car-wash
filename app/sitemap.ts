import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { getAllPosts, postPath } from "@/lib/blog";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import { abs, HREFLANG } from "@/lib/seo";

// Fixed dates (no Date.now under Cache Components). Bump a page's date when its content changes.
const SITE_UPDATED = "2026-11-12";
const REDESIGNED = "2026-12-03"; // Malay and Chinese pages rebuilt to match English; FAQ schema
const PRICES_UPDATED = "2026-12-23"; // wiper removed, pay-later info added

type Entry = MetadataRoute.Sitemap[number];

function pair(en: string, ms: string, zh: string, lastModified: string, priority: number): Entry[] {
  const languages = { [HREFLANG.en]: abs(en), [HREFLANG.ms]: abs(ms), [HREFLANG.zh]: abs(zh) };
  return [en, ms, zh].map((url) => ({ url: abs(url), lastModified, priority, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { outlets } = await getContent();
  const entries: MetadataRoute.Sitemap = [
    ...pair("/", "/ms/", "/zh/", REDESIGNED, 1),
    ...pair("/services/", "/ms/harga/", "/zh/prices/", PRICES_UPDATED, 0.9),
    ...pair("/outlets/", "/ms/cawangan/", "/zh/outlets/", REDESIGNED, 0.9),
    ...pair("/faq/", "/ms/soalan-lazim/", "/zh/faq/", REDESIGNED, 0.7),
    ...pair("/blog/", "/ms/blog/", "/zh/blog/", SITE_UPDATED, 0.7),
    ...pair("/promotion/", "/ms/promosi/", "/zh/promotion/", PRICES_UPDATED, 0.6),
    ...pair("/mobile-app/", "/ms/aplikasi/", "/zh/mobile-app/", SITE_UPDATED, 0.6),
    ...pair("/about-us/", "/ms/tentang-kami/", "/zh/about-us/", REDESIGNED, 0.5),
    ...pair("/contacts/", "/ms/hubungi/", "/zh/contacts/", REDESIGNED, 0.6),
    ...pair("/partners/", "/ms/rakan-niaga/", "/zh/partners/", "2026-12-23", 0.5),
    { url: abs("/privacy/"), lastModified: SITE_UPDATED, priority: 0.2 },
  ];

  for (const o of outlets) {
    entries.push(...pair(`/outlets/${o.slug}/`, `/ms/cawangan/${o.slug}/`, `/zh/outlets/${o.slug}/`, REDESIGNED, 0.8));
  }

  for (const s of SERVICE_PAGES) {
    entries.push(...pair(servicePath("en", s.slug), servicePath("ms", s.slug), servicePath("zh", s.slug), PRICES_UPDATED, 0.8));
  }

  const en = getAllPosts("en");
  const ms = getAllPosts("ms");
  const zh = getAllPosts("zh");
  // A post exists in up to three languages. English posts link to Malay by `pair`; Chinese posts
  // point at the English (`pair`) and Malay (`pairMs`) slugs.
  const seen = new Set<string>();
  const add = (lang: "en" | "ms" | "zh", slug: string, lastModified: string, group: Record<string, string>) => {
    const key = `${lang}/${slug}`;
    if (seen.has(key)) return;
    seen.add(key);
    entries.push({
      url: abs(postPath(lang, slug)),
      lastModified,
      priority: 0.6,
      ...(Object.keys(group).length > 1 ? { alternates: { languages: group } } : {}),
    });
  };
  const all = [...en.map((p) => ({ p, lang: "en" as const })), ...ms.map((p) => ({ p, lang: "ms" as const })), ...zh.map((p) => ({ p, lang: "zh" as const }))];
  for (const { p, lang } of all) {
    const enSlug = lang === "en" ? p.slug : lang === "zh" ? p.pair : p.pair;
    const enPost = enSlug ? en.find((x) => x.slug === enSlug) : undefined;
    const msSlug = lang === "ms" ? p.slug : lang === "en" ? p.pair : p.pairMs;
    const msPost = msSlug ? ms.find((x) => x.slug === msSlug) : undefined;
    const zhPost =
      lang === "zh" ? p : zh.find((x) => (lang === "en" ? x.pair === p.slug : x.pairMs === p.slug));
    const group: Record<string, string> = {};
    if (lang === "en" || enPost) group[HREFLANG.en] = abs(postPath("en", enPost?.slug ?? p.slug));
    if (lang === "ms" || msPost) group[HREFLANG.ms] = abs(postPath("ms", msPost?.slug ?? p.slug));
    if (zhPost) group[HREFLANG.zh] = abs(postPath("zh", zhPost.slug));
    add(lang, p.slug, p.updated ?? p.date, group);
  }
  return entries;
}
