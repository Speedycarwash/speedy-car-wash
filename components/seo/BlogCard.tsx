// Blog index card + outlet mini card (shared by blog pages and the Malay hub).
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { img } from "@/lib/images";
import { ROUTES, t } from "@/lib/i18n";
import { postPath, type PostMeta } from "@/lib/blog";
import type { Lang } from "@/lib/seo";
import type { Outlet } from "@/lib/types";

const MONTHS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ms: ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"],
  zh: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
} as const;

/** "2026-11-12" -> "12 Nov 2026" without touching Date (no clock reads on the server). */
export function formatDate(iso: string, lang: Lang): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  if (lang === "zh") return `${m[1]}年${Number(m[2])}月${Number(m[3])}日`;
  return `${Number(m[3])} ${MONTHS[lang][Number(m[2]) - 1] ?? m[2]} ${m[1]}`;
}

export function BlogCard({ post, lang }: { post: PostMeta; lang: Lang }) {
  const L = t(lang);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line transition-shadow duration-200 hover:shadow-lift">
      <Link href={postPath(lang, post.slug)} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] bg-brand-soft">
          <Image
            src={img(post.hero)}
            alt={post.heroAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span aria-hidden> · </span>
            {post.readingMinutes} {L.minRead}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-brand-deep group-hover:text-brand">
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-muted">{post.description}</p>
          <span className="mt-4 font-semibold text-brand">{L.readMore} →</span>
        </div>
      </Link>
    </article>
  );
}

export function OutletCard({ outlet, lang }: { outlet: Outlet; lang: Lang }) {
  const L = t(lang);
  return (
    <li className="flex flex-col overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line">
      <Link href={ROUTES[lang].outlet(outlet.slug)} className="group block">
        <div className="relative aspect-[16/9] bg-brand-soft">
          <Image
            src={img(outlet.image)}
            alt={`Speedy Car Wash ${outlet.name}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 pt-4">
          <h3 className="font-display text-2xl font-bold text-brand-deep group-hover:text-brand">
            {outlet.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {lang === "ms"
              ? `${L.openDaily}, 8 pagi hingga 8 malam`
              : lang === "zh"
                ? `${L.openDaily}，早上 8 点至晚上 8 点`
                : `${L.openDaily}, 8AM to 8PM`}
          </p>
          {outlet.expressLane && (
            <p className="mt-1 text-sm font-semibold text-brand">{L.expressLane}</p>
          )}
        </div>
      </Link>
      <div className="mt-auto p-5 pt-3">
        <a
          href={outlet.phoneTel}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-brand px-5 font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
        >
          <Phone aria-hidden className="size-4" />
          {outlet.phoneDisplay}
        </a>
      </div>
    </li>
  );
}
