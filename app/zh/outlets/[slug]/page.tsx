import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OutletLanding, hasOutletCopy, outletMetadata } from "@/components/seo/OutletLanding";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { outlets } = await getContent();
  return outlets.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { outlets } = await getContent();
  const outlet = outlets.find((o) => o.slug === slug);
  if (!outlet || !hasOutletCopy("zh", slug)) notFound();
  return outletMetadata("zh", outlet);
}

export default async function OutletPageZh({ params }: Props) {
  const { slug } = await params;
  const { outlets, prices, settings } = await getContent();
  const outlet = outlets.find((o) => o.slug === slug);
  if (!outlet || !hasOutletCopy("zh", slug)) notFound();
  return <OutletLanding lang="zh" outlet={outlet} outlets={outlets} prices={prices} settings={settings} />;
}
