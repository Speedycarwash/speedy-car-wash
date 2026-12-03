import type { Lang } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { callLines } from "@/lib/phones";
import { WashLane } from "@/components/home/WashLane";
import { ArriveHero } from "@/components/home/ArriveHero";
import { DriveOn } from "@/components/home/DriveOn";
import { LightsDown } from "@/components/home/LightsDown";
import { FoamTunnel } from "@/components/home/FoamTunnel";
import { OutStation } from "@/components/home/OutStation";
import { PriceBoard } from "@/components/home/PriceBoard";
import { OutletExits } from "@/components/home/OutletExits";
import { ExitTicket } from "@/components/home/ExitTicket";
import { AppSection } from "@/components/home/AppSection";
import { CheapWashInfo } from "@/components/home/CheapWashInfo";
import { findPrice, startingPrice } from "@/components/home/data";

// The home page is a drive-thru wash tunnel: each scene is a station
// (see components/home/stations.ts), with the wash clock lane on top.
export async function HomeBody({ lang }: { lang: Lang }) {
  const { settings, outlets, prices, reviews } = await getContent();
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
      <WashLane />
      <ArriveHero
        price={start}
        whatsappUrl={settings.whatsappUrl}
        plateSrc={img("hero-lane")}
        carSrc={img("hero-car-rear")}
      />
      <DriveOn lang={lang} />
      <LightsDown />
      <FoamTunnel
        frames={{
          dusty: img("wash-dusty"),
          foam: img("hero-car"),
          rinse: img("wash-rinse"),
          shine: img("wash-shine"),
        }}
        rainbowSmall={groups[1].small?.price}
        rainbowBig={groups[1].big?.price}
      />
      <OutStation price={start} reviews={reviews} settings={settings} />
      <PriceBoard groups={groups} />
      <OutletExits lang={lang} outlets={outlets} settings={settings} />
      <AppSection lang={lang} settings={settings} />
      <CheapWashInfo lang={lang} small={groups[0].small?.price ?? "RM9"} big={groups[0].big?.price ?? "RM11"} />
      <ExitTicket settings={settings} outlets={outlets} callLines={callLines(outlets)} price={start} />
    </>
  );
}
