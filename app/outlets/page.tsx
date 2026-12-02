import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { OutletsExplorer } from "@/components/outlets/OutletsExplorer";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Car Wash Outlets in Kota Kinabalu & Tuaran",
  description:
    "6 drive-thru car wash outlets: Putatan, Likas, Kepayan, Penampang, Tuaran and Telipok. Addresses, phone numbers, open daily 8AM to 8PM.",
  alternates: alternatesFor("en", { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" }),
};

export default async function OutletsPage() {
  const { outlets, settings } = await getContent();
  const views = outlets.map((o) => ({ ...o, imageSrc: img(o.image) }));

  return (
    <>
      <PageHero
        eyebrow="Find us"
        title="Our outlets"
        intro={`${outlets.length} drive-thru outlets across Sabah. ${settings.hours}.`}
      />
      <Section
        tone="white"
        title={`${outlets.length} drive-thru outlets around Kota Kinabalu and Tuaran`}
      >
        <OutletsExplorer outlets={views} />
      </Section>
    </>
  );
}
