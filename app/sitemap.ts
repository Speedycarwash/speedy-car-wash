import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { getAllPosts, postPath } from "@/lib/blog";
import { abs, HREFLANG } from "@/lib/seo";

// Fixed dates (no Date.now under Cache Components). Bump when a page's content changes.
const SITE_UPDATED = "2026-11-12";

type Entry = MetadataRoute.Sitemap[number];

function pair(en: string, ms: string, lastModified: string, priority: number): Entry[] {
  const languages = { [HREFLANG.en]: abs(en), [HREFLANG.ms]: abs(ms) };
  return [
    { url: abs(en), lastModified, priority, alternates: { languages } },
    { url: abs(ms), lastModified, priority, alternates: { languages } },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { outlets } = await getContent();
  const entries: MetadataRoute.Sitemap = [
    ...pair("/", "/ms/", SITE_UPDATED, 1),
    ...pair("/services/", "/ms/harga/", SITE_UPDATED, 0.9),
    ...pair("/outlets/", "/ms/cawangan/", SITE_UPDATED, 0.9),
    ...pair("/faq/", "/ms/soalan-lazim/", SITE_UPDATED, 0.7),
    ...pair("/blog/", "/ms/blog/", SITE_UPDATED, 0.7),
    { url: abs("/promotion/"), lastModified: SITE_UPDATED, priority: 0.6 },
    { url: abs("/mobile-app/"), lastModified: SITE_UPDATED, priority: 0.6 },
    { url: abs("/about-us/"), lastModified: SITE_UPDATED, priority: 0.5 },
    { url: abs("/contacts/"), lastModified: SITE_UPDATED, priority: 0.6 },
    { url: abs("/privacy/"), lastModified: SITE_UPDATED, priority: 0.2 },
  ];

  for (const o of outlets) {
    entries.push(...pair(`/outlets/${o.slug}/`, `/ms/cawangan/${o.slug}/`, SITE_UPDATED, 0.8));
  }

  const en = getAllPosts("en");
  const ms = getAllPosts("ms");
  const seenMs = new Set<string>();
  for (const p of en) {
    const mate = p.pair ? ms.find((m) => m.slug === p.pair) : undefined;
    const lastModified = p.updated ?? p.date;
    if (mate) {
      seenMs.add(mate.slug);
      const languages = {
        [HREFLANG.en]: abs(postPath("en", p.slug)),
        [HREFLANG.ms]: abs(postPath("ms", mate.slug)),
      };
      entries.push({ url: abs(postPath("en", p.slug)), lastModified, priority: 0.6, alternates: { languages } });
      entries.push({
        url: abs(postPath("ms", mate.slug)),
        lastModified: mate.updated ?? mate.date,
        priority: 0.6,
        alternates: { languages },
      });
    } else {
      entries.push({ url: abs(postPath("en", p.slug)), lastModified, priority: 0.6 });
    }
  }
  for (const m of ms) {
    if (seenMs.has(m.slug)) continue;
    entries.push({ url: abs(postPath("ms", m.slug)), lastModified: m.updated ?? m.date, priority: 0.6 });
  }
  return entries;
}
