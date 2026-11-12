// Shared page bodies for the blog: the index (BlogIndex) and one post (BlogArticle).
// Used by app/blog/* (English) and app/ms/blog/* (Malay).
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogCard, OutletCard, formatDate } from "@/components/seo/BlogCard";
import { LangSwitch } from "@/components/seo/LangSwitch";
import { Prose } from "@/components/seo/Prose";
import { QA } from "@/components/seo/QA";
import { postPath, type Post, type PostMeta } from "@/lib/blog";
import { img } from "@/lib/images";
import { ROUTES, t } from "@/lib/i18n";
import { blogPostingSchema, breadcrumbSchema, type Lang } from "@/lib/seo";
import type { Outlet } from "@/lib/types";

const INDEX_COPY = {
  en: {
    eyebrow: "Speedy Car Wash blog",
    title: "Car wash tips and guides",
    intro:
      "Plain answers on keeping your car clean in Sabah, from the Speedy Car Wash team.",
    empty: "New articles are on the way.",
  },
  ms: {
    eyebrow: "Blog Speedy Car Wash",
    title: "Petua dan panduan cuci kereta",
    intro:
      "Jawapan ringkas untuk jaga kereta anda di Sabah, daripada pasukan Speedy Car Wash.",
    empty: "Artikel baharu akan menyusul.",
  },
} as const;

export function BlogIndex({ lang, posts }: { lang: Lang; posts: PostMeta[] }) {
  const c = INDEX_COPY[lang];
  return (
    <div lang={lang}>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <Section tone="soft">
        {posts.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} lang={lang} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-muted">{c.empty}</p>
        )}
      </Section>
    </div>
  );
}

const CTA_COPY = {
  en: {
    title: "Ready for a clean car from RM9?",
    intro: "Drive in any time from 8AM to 8PM. Questions first? WhatsApp us and we will help.",
  },
  ms: {
    title: "Nak kereta bersih dari RM9?",
    intro: "Pandu masuk bila-bila masa dari 8 pagi hingga 8 malam. Ada soalan? WhatsApp kami.",
  },
} as const;

type ArticleProps = {
  post: Post;
  lang: Lang;
  /** Path of the other-language version, only when that file exists. */
  pairHref?: string;
  /** Outlets to show (already filtered to post.outlets, or all if that list was empty). */
  outlets: Outlet[];
  whatsappUrl: string;
};

export function BlogArticle({ post, lang, pairHref, outlets, whatsappUrl }: ArticleProps) {
  const L = t(lang);
  const path = postPath(lang, post.slug);
  const cta = CTA_COPY[lang];

  return (
    <article lang={lang}>
      <JsonLd
        data={[
          blogPostingSchema({
            title: post.title,
            description: post.description,
            path,
            date: post.date,
            updated: post.updated,
            lang,
            hero: post.hero,
          }),
          breadcrumbSchema([
            { name: L.home, path: ROUTES[lang].home },
            { name: L.blog, path: ROUTES[lang].blog },
            { name: post.title, path },
          ]),
        ]}
      />

      <PageHero eyebrow={L.blog} title={post.title} intro={post.description}>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-white/85">
          <p>
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden> · </span>
                {L.updated} <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time>
              </>
            )}
            <span aria-hidden> · </span>
            {post.readingMinutes} {L.minRead}
          </p>
          {pairHref && <LangSwitch lang={lang} href={pairHref} />}
        </div>
      </PageHero>

      <Section tone="white" className="!py-10 md:!py-14">
        <div className="mx-auto max-w-3xl">
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-(--radius-card) bg-brand-soft shadow-card">
            <Image
              src={img(post.hero)}
              alt={post.heroAlt}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          <Prose html={post.html} />
        </div>
      </Section>

      {post.faq.length > 0 && (
        <Section tone="soft" className="!py-12 md:!py-16">
          <div className="mx-auto max-w-3xl">
            <QA title={L.questions} items={post.faq.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </Section>
      )}

      <Section tone="white" title={L.relatedOutlets}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outlets.map((o) => (
            <OutletCard key={o.slug} outlet={o} lang={lang} />
          ))}
        </ul>
      </Section>

      <Section tone="deep" align="center" title={cta.title} intro={cta.intro}>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            {L.whatsappCs}
          </Button>
          <Button href={ROUTES[lang].prices} variant="ghost">
            {L.seeAllPrices}
          </Button>
        </div>
      </Section>
    </article>
  );
}
