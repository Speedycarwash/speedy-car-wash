import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageBody } from "@/components/services/ServicePageBody";
import { SERVICE_BY_SLUG, SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import { alternatesFor } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_BY_SLUG[slug];
  if (!page) return {};
  return {
    title: page.metaTitle.en,
    description: page.metaDescription.en,
    alternates: alternatesFor("en", {
      en: servicePath("en", slug),
      ms: servicePath("ms", slug),
      zh: servicePath("zh", slug),
    }),
    openGraph: { locale: "en_MY", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!SERVICE_BY_SLUG[slug]) notFound();
  return <ServicePageBody lang="en" slug={slug} />;
}
