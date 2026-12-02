import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, Zap } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";
import { callLines } from "@/lib/phones";
import ms from "@/content/outlets/ms.json";

const { index } = ms;

export const metadata: Metadata = {
  title: index.title,
  description: index.description,
  alternates: alternatesFor("ms", { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" }),
  openGraph: {
    images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }],
    siteName: "Speedy Car Wash",
    type: "website",
    locale: "ms_MY",
    title: index.title,
    description: index.description,
    url: "/ms/cawangan/",
  },
};

export default async function CawanganPage() {
  const { outlets, settings } = await getContent();
  const L = t("ms");
  const R = ROUTES.ms;
  const lines = callLines(outlets);

  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: L.home, path: R.home },
          { name: L.outlets, path: R.outlets },
        ])}
      />
      <PageHero eyebrow={index.eyebrow} title={index.h1} intro={index.intro}>
        <Link
          href={ROUTES.en.outlets}
          hrefLang="en-MY"
          lang="en"
          className="mt-6 inline-block text-sm font-semibold text-sun underline underline-offset-4"
        >
          {L.langSwitch}
        </Link>
      </PageHero>

      <Section tone="soft" title={index.areaTitle} intro={index.areaIntro}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outlets.map((o) => (
            <li key={o.slug}>
              <Link
                href={R.outlet(o.slug)}
                className="block h-full overflow-hidden rounded-(--radius-card) border border-brand-line bg-foam shadow-card transition-shadow hover:shadow-lift"
              >
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={img(o.image)}
                    alt={`Cawangan Speedy Car Wash ${o.name}`}
                    fill
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  {o.expressLane && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-sm font-bold text-brand-ink shadow-card">
                      <Zap aria-hidden className="size-4" />
                      {L.expressLane}
                    </span>
                  )}
                </span>
                <span className="block p-6">
                  <span className="block font-display text-3xl font-extrabold italic text-brand-ink">
                    Speedy Car Wash {o.name}
                  </span>
                  <span className="mt-3 flex gap-2 text-muted">
                    <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                    {o.address}
                  </span>
                  <span className="mt-2 flex gap-2 text-muted">
                    <Clock aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                    {ms.ui.hoursValue}
                  </span>
                  <span className="mt-2 flex gap-2 text-muted">
                    <Phone aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                    {o.phoneDisplay}
                  </span>
                  <span className="mt-4 block font-semibold text-brand underline underline-offset-4">
                    {index.viewOutlet}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={index.linesTitle} intro={index.linesIntro.replace("{wa}", settings.whatsappDisplay)}>
        <ul className="grid gap-4 md:grid-cols-3">
          {lines.map((l) => (
            <li
              key={l.tel}
              className="rounded-(--radius-card) border border-brand-line bg-brand-soft p-6 shadow-card"
            >
              <p className="text-sm font-bold uppercase tracking-wider text-muted">{l.label}</p>
              <a href={l.tel} className="mt-2 block text-2xl font-semibold text-brand underline underline-offset-4">
                {l.display}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">{index.expressNote}</p>
      </Section>
    </div>
  );
}
