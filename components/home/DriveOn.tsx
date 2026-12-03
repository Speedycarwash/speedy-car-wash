// Station 2, Drive on. A hard cut to sunny yellow. The real flat-conveyor photo
// wipes in as you scroll, like rolling onto the conveyor.
import Image from "next/image";
import { img } from "@/lib/images";
import { ScrollWipe } from "./ScrollWipe";
import { tr } from "@/lib/ui-text";
import type { Lang } from "@/lib/seo";

export function DriveOn({ lang }: { lang: Lang }) {
  return (
    <section
      id="drive-on"
      data-station="drive-on"
      aria-labelledby="drive-on-title"
      className="ground-sun relative overflow-hidden py-20 md:py-32"
    >
      <div
        aria-hidden
        className="speed-lines-ink pointer-events-none absolute -right-8 top-16 h-16 w-40 opacity-15 md:top-24 md:w-72"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <h2
            id="drive-on-title"
            className="text-[clamp(3.4rem,11vw,7.5rem)] font-black leading-[0.86] tracking-[-0.02em]"
          >
            {tr(lang, "Stay in")}
            <br />
            {tr(lang, "your seat.")}
          </h2>
          <p className="mt-6 max-w-md text-lg font-medium md:text-xl">
            {tr(lang, "Roll onto the Flat Conveyor, the first in Malaysia. It takes every car, low-chassis ones too. Hands off the wheel, the tunnel does the rest.")}
          </p>
        </div>
        <ScrollWipe from="left" className="relative md:col-span-6 md:-mr-10 lg:-mr-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-card) bg-brand-ink shadow-lift">
            <Image
              src={img("feature-technology")}
              alt={tr(lang, "The flat conveyor at the entrance of a Speedy wash tunnel")}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </ScrollWipe>
      </div>
    </section>
  );
}
