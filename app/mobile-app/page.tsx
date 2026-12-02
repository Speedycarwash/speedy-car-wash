import type { Metadata } from "next";
import Image from "next/image";
import { Download, Gift, Tag } from "lucide-react";
import { alternatesFor } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Speedy Car Wash App: Download for iPhone and Android",
  description:
    "Download the Speedy Car Wash app on the App Store or Google Play. Top up RM10 for the first time and get 1 free Normal Wash, plus member prices.",
  alternates: alternatesFor("en", { en: "/mobile-app/" }),
};

// Same store links as the /app/ redirect. Settings can override them later.
const APP_STORE = "https://apps.apple.com/my/app/speedy-car-wash/id1565298898";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash";

export default async function MobileAppPage() {
  const { settings } = await getContent();
  const appStore = settings.appStoreUrl ?? APP_STORE;
  const playStore = settings.playStoreUrl ?? GOOGLE_PLAY;

  return (
    <>
      <PageHero
        eyebrow="Speedy Car Wash App"
        title="Get the Speedy app."
        intro="Top up RM10 for the first time and get 1 Normal Wash free. Download it on the App Store or Google Play."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={appStore} variant="sun" icon={<Download aria-hidden className="size-5" />}>
            Download on the App Store
          </Button>
          <Button href={playStore} variant="ghost" icon={<Download aria-hidden className="size-5" />}>
            Get it on Google Play
          </Button>
        </div>
      </PageHero>

      <Section tone="white" eyebrow="Why use the app" title="More saving every wash">
        <Reveal as="ul" className="grid list-none gap-6 md:grid-cols-2">
          <li data-reveal className="ground-sun bevel flex gap-5 rounded-(--radius-card) p-7">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-ink text-sun">
              <Gift className="size-7" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-4xl font-extrabold italic leading-none">
                First top-up bonus
              </span>
              <span className="mt-2 block text-lg">
                Top up RM10 for the first time and get 1 Normal Wash free.
              </span>
            </span>
          </li>
          <li data-reveal className="ground-blue flex gap-5 rounded-(--radius-card) p-7">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-sun text-brand-ink">
              <Tag className="size-7" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-4xl font-extrabold italic leading-none">
                Member prices
              </span>
              <span className="mt-2 block text-lg text-white/90">
                App members pay less on selected services and products.
              </span>
              <span className="mt-3 block">
                <Button href="/promotion/" variant="ghost">
                  See member prices
                </Button>
              </span>
            </span>
          </li>
        </Reveal>
      </Section>

      <Section
        tone="soft"
        eyebrow="On a computer?"
        title="Scan to download"
        intro="Scan the QR code with your phone, or tap a button above if you are already on your phone."
      >
        <Reveal>
          <div
            data-reveal
            className="relative mx-auto aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-(--radius-card) border-[6px] border-white bg-white shadow-lift"
          >
            <Image
              src={img("promo-app")}
              alt="QR codes to download the Speedy Car Wash app on Google Play, the App Store and Huawei AppGallery"
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              quality={90}
              className="object-contain"
            />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
