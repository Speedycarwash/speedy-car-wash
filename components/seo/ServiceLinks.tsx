// Plain HTML links to service pages, labelled with the service name in the page language.
import Link from "next/link";
import { SERVICE_BY_SLUG, SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import type { Lang } from "@/lib/seo";

export function ServiceLinks({ lang, slugs }: { lang: Lang; slugs?: string[] }) {
  const list = slugs ? slugs.map((s) => SERVICE_BY_SLUG[s]) : SERVICE_PAGES;
  return (
    <ul className="flex flex-wrap gap-3">
      {list.map((s) => (
        <li key={s.slug}>
          <Link
            href={servicePath(lang, s.slug)}
            className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-brand ring-1 ring-brand-line hover:bg-brand hover:text-white"
          >
            {s.name[lang]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
