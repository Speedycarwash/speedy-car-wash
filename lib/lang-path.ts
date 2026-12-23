// Maps a page path to its counterpart in another language, for the header language switch.
// Pages with no translation (privacy policy) fall back to the target language's home.
export type SiteLang = "en" | "ms" | "zh";

// One row per translated section: [en, ms, zh]. Home pages are handled separately.
const SECTIONS: Record<SiteLang, string>[] = [
  { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" },
  { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" },
  { en: "/faq/", ms: "/ms/soalan-lazim/", zh: "/zh/faq/" },
  { en: "/blog/", ms: "/ms/blog/", zh: "/zh/blog/" },
  { en: "/mobile-app/", ms: "/ms/aplikasi/", zh: "/zh/mobile-app/" },
  { en: "/promotion/", ms: "/ms/promosi/", zh: "/zh/promotion/" },
  { en: "/about-us/", ms: "/ms/tentang-kami/", zh: "/zh/about-us/" },
  { en: "/contacts/", ms: "/ms/hubungi/", zh: "/zh/contacts/" },
  { en: "/partners/", ms: "/ms/rakan-niaga/", zh: "/zh/partners/" },
];

const HOME: Record<SiteLang, string> = { en: "/", ms: "/ms/", zh: "/zh/" };

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export function currentLang(pathname: string | null): SiteLang {
  const p = withSlash(pathname ?? "/");
  if (p === "/ms/" || p.startsWith("/ms/")) return "ms";
  if (p === "/zh/" || p.startsWith("/zh/")) return "zh";
  return "en";
}

/** Path of the same page in `target`. */
export function langPath(pathname: string | null, target: SiteLang): string {
  const p = withSlash(pathname ?? "/");
  const from = currentLang(p);
  if (from === target) return p;
  if (p === HOME[from]) return HOME[target];
  for (const row of SECTIONS) {
    if (p === row[from]) return row[target];
    if (p.startsWith(row[from])) {
      // Outlet pages map 1:1 by slug. Blog posts do not (their slugs differ), so they go to the blog index.
      return row.en === "/outlets/" || row.en === "/services/" ? row[target] + p.slice(row[from].length) : row[target];
    }
  }
  return HOME[target];
}

/** An English site path ("/services/", "/#top") as the same page in `lang`. */
export function localHref(lang: SiteLang, href: string): string {
  if (lang === "en" || !href.startsWith("/")) return href;
  const [path, hash] = href.split("#");
  const target = path === "/privacy/" ? path : langPath(path || "/", lang);
  return hash ? `${target}#${hash}` : target;
}
