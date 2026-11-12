import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhySpeedy } from "@/components/home/WhySpeedy";
import { RainbowSpotlight } from "@/components/home/RainbowSpotlight";
import { PopularPrices } from "@/components/home/PopularPrices";
import { OutletsTeaser } from "@/components/home/OutletsTeaser";
import { Reviews } from "@/components/home/Reviews";
import { AppSection } from "@/components/home/AppSection";
import { ClosingCta } from "@/components/home/ClosingCta";
import { findPrice, startingPrice } from "@/components/home/data";
import { callLines } from "@/lib/phones";

export const metadata: Metadata = {
  alternates: alternatesFor("en", { en: "/", ms: "/ms/" }),
};

export default async function Home() {
  const { settings, outlets, prices, services, reviews } = await getContent();
  const start = startingPrice(prices);

  const groups = [
    {
      title: "Normal Wash",
      small: findPrice(prices, "normal-wash-small-car", /^normal wash.*small/i),
      big: findPrice(prices, "normal-wash-big-car", /^normal wash.*big/i),
    },
    {
      title: "Rainbow Wash",
      small: findPrice(prices, "rainbow-wash-small-car", /^rainbow.*small/i),
      big: findPrice(prices, "rainbow-wash-big-car", /^rainbow.*big/i),
    },
    {
      title: "Vacuum",
      small: findPrice(prices, "vacuum-small-car", /^vacuum.*small/i),
      big: findPrice(prices, "vacuum-big-car", /^vacuum.*big/i),
    },
  ];

  return (
    <>
      <Hero price={start} whatsappUrl={settings.whatsappUrl} />
      <TrustStrip settings={settings} outletCount={outlets.length} />
      <WhySpeedy startPrice={start} />
      <RainbowSpotlight
        service={services.find((s) => s.slug === "rainbow-wash")}
        small={groups[1].small}
        big={groups[1].big}
      />
      <PopularPrices groups={groups} />
      <OutletsTeaser outlets={outlets} />
      <Reviews reviews={reviews} settings={settings} />
      <AppSection settings={settings} />
      <ClosingCta settings={settings} callLines={callLines(outlets)} />
    </>
  );
}
