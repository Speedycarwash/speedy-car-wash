// The outlets page, shared by the three languages.
import { OutletsExplorer } from "@/components/outlets/OutletsExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import type { Lang } from "@/lib/seo";
import { tr, trHours } from "@/lib/ui-text";

export async function OutletsBody({ lang }: { lang: Lang }) {
  const { outlets, settings } = await getContent();
  const views = outlets.map((o) => ({ ...o, imageSrc: img(o.image) }));
  const count = outlets.length;

  return (
    <>
      <PageHero
        eyebrow={tr(lang, "Find us")}
        title={tr(lang, "Our outlets")}
        intro={tr(lang, "{count} drive-thru outlets across Sabah. {hours}.", { count, hours: trHours(lang, settings.hours) })}
      />
      <Section tone="white" title={tr(lang, "{count} drive-thru outlets around Kota Kinabalu and Tuaran", { count })}>
        <OutletsExplorer outlets={views} />
      </Section>
    </>
  );
}
