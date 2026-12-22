// One service page (Rainbow Wash, Vacuum, ...), shared by the three languages.
// Wording lives in lib/service-pages.ts; prices are read from the content data.
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin, MessageCircle, Smartphone } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { QA } from "@/components/seo/QA";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { ROUTES } from "@/lib/i18n";
import { postPath } from "@/lib/blog";
import { BLOG_BY_LANG, SERVICE_BY_SLUG, formatPrice, servicePath } from "@/lib/service-pages";
import { breadcrumbSchema, faqSchema, serviceSchema, type Lang } from "@/lib/seo";

const COPY = {
  en: {
    eyebrow: "Service",
    ask: "Ask on WhatsApp",
    outlets: "Find an outlet",
    priceTitle: "Price",
    normal: "Normal price",
    member: "App member",
    whoTitle: "Who it is for",
    includedTitle: "What is included",
    timeTitle: "How long it takes",
    whereTitle: "Where you can get it",
    all: "Every Speedy outlet. Open daily 8AM to 8PM.",
    some: "Please WhatsApp us or call your outlet to confirm this service before you go.",
    likas: "Speedy Car Wash Likas only.",
    faqTitle: "Common questions",
    moreTitle: "Keep reading",
    allPrices: "See the full price list",
    app: "App members pay less. See the Speedy app",
    outletsLink: "All 6 outlets and phone numbers",
    blog: "Read our guide on the blog",
    otherServices: "Other services",
    home: "Home",
    services: "Services & Prices",
    wa: "Hi Speedy, I would like to ask about",
    appPath: "/mobile-app/",
  },
  ms: {
    eyebrow: "Servis",
    ask: "Tanya di WhatsApp",
    outlets: "Cari cawangan",
    priceTitle: "Harga",
    normal: "Harga biasa",
    member: "Ahli app",
    whoTitle: "Sesuai untuk siapa",
    includedTitle: "Apa yang termasuk",
    timeTitle: "Berapa lama",
    whereTitle: "Di mana boleh dapat",
    all: "Semua cawangan Speedy. Buka setiap hari 8 pagi hingga 8 malam.",
    some: "Sila WhatsApp kami atau telefon cawangan anda untuk pastikan servis ini sebelum datang.",
    likas: "Speedy Car Wash Likas sahaja.",
    faqTitle: "Soalan lazim",
    moreTitle: "Baca lagi",
    allPrices: "Lihat senarai harga penuh",
    app: "Ahli app bayar lebih murah. Lihat app Speedy",
    outletsLink: "Semua 6 cawangan dan nombor telefon",
    blog: "Baca panduan kami di blog",
    otherServices: "Servis lain",
    home: "Utama",
    services: "Servis & Harga",
    wa: "Hai Speedy, saya nak tanya pasal",
    appPath: "/ms/aplikasi/",
  },
  zh: {
    eyebrow: "服务",
    ask: "WhatsApp 咨询",
    outlets: "查找分店",
    priceTitle: "价格",
    normal: "原价",
    member: "应用会员价",
    whoTitle: "适合谁",
    includedTitle: "包含内容",
    timeTitle: "所需时间",
    whereTitle: "哪里可以做",
    all: "所有 Speedy 分店。每天早上 8 点至晚上 8 点营业。",
    some: "出发前请 WhatsApp 我们或致电分店确认此服务。",
    likas: "仅限 Speedy Car Wash Likas。",
    faqTitle: "常见问题",
    moreTitle: "延伸阅读",
    allPrices: "查看完整价格表",
    app: "应用会员更优惠。了解 Speedy 应用",
    outletsLink: "全部 6 家分店与电话",
    blog: "阅读博客指南",
    otherServices: "其他服务",
    home: "首页",
    services: "服务与价格",
    wa: "您好 Speedy，我想咨询",
    appPath: "/zh/mobile-app/",
  },
} as const;

const linkCls =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4";

export async function ServicePageBody({ lang, slug }: { lang: Lang; slug: string }) {
  const page = SERVICE_BY_SLUG[slug];
  if (!page) notFound();
  const c = COPY[lang];
  const { prices, promotions, settings } = await getContent();

  const rows = page.rows.flatMap((r) => {
    const promo = r.promo ? promotions.find((p) => p.id === r.id) : undefined;
    const price = r.promo ? undefined : prices.find((p) => p.id === r.id);
    const normal = promo?.normalPrice ?? price?.price;
    if (!normal) return [];
    const amount = promo ? Number(promo.normalPrice.replace(/[^\d.]/g, "")) : (price?.amount ?? null);
    return [{ label: r.label[lang], normal: formatPrice(normal, lang), member: promo?.memberPrice, amount }];
  });
  const hasMember = rows.some((r) => r.member);
  const name = page.name[lang];
  const path = servicePath(lang, slug);
  const R = ROUTES[lang];
  const blogSlug = page.blog ? BLOG_BY_LANG[page.blog]?.[lang] : undefined;
  const wa = `${settings.whatsappUrl}?text=${encodeURIComponent(`${c.wa} ${name}.`)}`;
  const htmlLang = lang === "zh" ? "zh-Hans" : lang;

  return (
    <div lang={htmlLang}>
      <JsonLd
        data={[
          serviceSchema({
            name,
            description: page.answer[lang],
            path,
            lang,
            offers: rows.filter((r) => r.amount !== null).map((r) => ({ name: `${name}: ${r.label}`, price: r.amount as number })),
          }),
          faqSchema(page.faq[lang]),
          breadcrumbSchema([
            { name: c.home, path: R.home },
            { name: c.services, path: R.prices },
            { name, path },
          ]),
        ]}
      />
      <PageHero eyebrow={c.eyebrow} title={name} intro={page.answer[lang]}>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={wa} variant="sun" icon={<MessageCircle aria-hidden className="size-5" />}>
            {c.ask}
          </Button>
          <Button href={R.outlets} variant="ghost" icon={<MapPin aria-hidden className="size-5" />}>
            {c.outlets}
          </Button>
        </div>
      </PageHero>

      {rows.length > 0 && (
        <Section tone="white" title={c.priceTitle}>
          <div className="overflow-hidden rounded-(--radius-card) ring-1 ring-brand-line">
            <table className="w-full text-left">
              <thead className="bg-brand-soft text-sm uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold" />
                  <th scope="col" className="px-4 py-3 font-bold">
                    {c.normal}
                  </th>
                  {hasMember && (
                    <th scope="col" className="px-4 py-3 font-bold">
                      {c.member}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-line">
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="px-4 py-4 font-semibold">
                      {r.label}
                    </th>
                    <td className="num px-4 py-4 text-xl font-extrabold text-brand">{r.normal}</td>
                    {hasMember && <td className="num px-4 py-4 text-xl font-extrabold">{r.member ?? ""}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-4xl sm:text-5xl">{c.includedTitle}</h2>
            <ul className="mt-5 space-y-3">
              {page.included[lang].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-success" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
            {page.image && (
              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-(--radius-card)">
                <Image
                  src={img(page.image)}
                  alt={lang === "ms" ? `${name} di Speedy Car Wash` : lang === "zh" ? `Speedy Car Wash 的${name}` : `${name} at Speedy Car Wash`}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <dl className="space-y-8">
            <div>
              <dt className="text-2xl font-extrabold text-brand-deep">{c.whoTitle}</dt>
              <dd className="mt-2 text-lg leading-relaxed">{page.who[lang]}</dd>
            </div>
            <div>
              <dt className="text-2xl font-extrabold text-brand-deep">{c.timeTitle}</dt>
              <dd className="mt-2 text-lg leading-relaxed">{page.time[lang]}</dd>
            </div>
            <div>
              <dt className="text-2xl font-extrabold text-brand-deep">{c.whereTitle}</dt>
              <dd className="mt-2 text-lg leading-relaxed">
                {page.likasOnly ? c.likas : page.allOutlets ? c.all : c.some}{" "}
                <Link href={R.outlets} className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4">
                  {c.outletsLink}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="white">
        <QA title={c.faqTitle} items={page.faq[lang]} />
      </Section>

      <Section tone="soft" title={c.moreTitle}>
        <div className="flex flex-col gap-1">
          <Link href={R.prices} className={linkCls}>
            {c.allPrices}
          </Link>
          <Link href={c.appPath} className={linkCls}>
            <Smartphone aria-hidden className="size-5" />
            {c.app}
          </Link>
          {blogSlug && (
            <Link href={postPath(lang, blogSlug)} className={linkCls}>
              {c.blog}
            </Link>
          )}
        </div>
        <h3 className="mt-8 text-3xl">{c.otherServices}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {page.related.map((s) => (
            <li key={s}>
              <Link
                href={servicePath(lang, s)}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-brand ring-1 ring-brand-line hover:bg-brand hover:text-white"
              >
                {SERVICE_BY_SLUG[s].name[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
