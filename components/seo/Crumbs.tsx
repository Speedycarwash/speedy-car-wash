// BreadcrumbList schema for a page one level below the home page.
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/i18n";
import { breadcrumbSchema, type Lang } from "@/lib/seo";

const HOME = { en: "Home", ms: "Utama", zh: "首页" };

export function Crumbs({ lang, name, path }: { lang: Lang; name: string; path: string }) {
  return <JsonLd data={breadcrumbSchema([{ name: HOME[lang], path: ROUTES[lang].home }, { name, path }])} />;
}
