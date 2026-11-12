import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { OutletsExplorer } from "@/components/outlets/OutletsExplorer";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Outlets",
  description:
    "Find a Speedy Car Wash drive-thru outlet in Putatan, Likas, Kepayan, Tuaran, Penampang or Telipok, Sabah. Open daily 8AM to 8PM.",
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
