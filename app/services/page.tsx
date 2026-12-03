import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import Image from "next/image";
import { MessageCircle, MapPin } from "lucide-react";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import type { PriceCategory } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CategoryNav } from "@/components/pricing/CategoryNav";
import { PriceGroup } from "@/components/pricing/PriceGroup";
import { SizeGuide } from "@/components/pricing/SizeGuide";
import { FeaturedProducts } from "@/components/products/FeaturedProducts";
import { callLines } from "@/lib/phones";

export const metadata: Metadata = {
  title: "Car Wash Prices in Sabah from RM9",
  description:
    "Drive-thru car wash from RM9 (small car) and RM11 (big car). Rainbow wash, vacuum, motor wash, wax and polish prices at 6 Sabah outlets.",
  alternates: alternatesFor("en", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
};

const ORDER: { id: PriceCategory; label: string }[] = [
  { id: "car-wash", label: "Car Wash" },
  { id: "vacuum", label: "Vacuum" },
  { id: "motor", label: "Motor" },
  { id: "add-on", label: "Add-On" },
  { id: "other", label: "Other" },
  { id: "retail", label: "Retail" },
  { id: "battery", label: "Car Battery" },
];

export default async function ServicesPage() {
  const { prices, services, settings, outlets, promotions } = await getContent();

  const groups = ORDER.map((c) => ({
    ...c,
    items: prices.filter((p) => p.category === c.id).sort((a, b) => a.sort - b.sort),
  })).filter((g) => g.items.length > 0);

  const infos = [...services].sort((a, b) => a.sort - b.sort);

  const featured = infos.find((s) => /rainbow/i.test(`${s.slug} ${s.name}`));
  const rest = infos.filter((s) => s !== featured);
  const lines = callLines(outlets);

  return (
    <>
      <PageHero
        eyebrow="Services & Prices"
        title="Honest prices. No surprises."
        intro="Car wash from RM9. Check your car size, find your service, and know the price before you drive in."
      >
        <div className="mt-6">
          <Button href="#products" variant="ghost">
            Car mats, fogging, Dr Fresh & batteries
          </Button>
        </div>
      </PageHero>

      <Section tone="white" title="Which size is your car?" intro="Prices depend on your car size. Match your car below, then read the price list.">
        <SizeGuide />
      </Section>

      <FeaturedProducts lang="en" promotions={promotions} outlets={outlets} settings={settings} />

      <Section tone="deep" eyebrow="Price list" title="Everything, with the price">
        <CategoryNav items={groups.map(({ id, label }) => ({ id, label }))} />
        <div className="space-y-10 lg:block lg:columns-2 lg:gap-x-10 lg:space-y-0 [&>section]:lg:mb-14 [&>section]:lg:break-inside-avoid">
          {groups.map((g) => (
            <PriceGroup key={g.id} id={g.id} label={g.label} items={g.items} callLines={lines} support={{ display: settings.whatsappDisplay, url: settings.whatsappUrl }} />
          ))}
        </div>
      </Section>

      {infos.length > 0 && (
        <Section tone="white" title="What each service does">
          {featured && (
            <Reveal className="mb-10 md:mb-14">
              <article
                data-reveal
                className="ground-night relative overflow-hidden rounded-(--radius-card) md:grid md:grid-cols-[1fr_1.15fr]"
              >
                <div aria-hidden className="rainbow-bands absolute inset-x-0 top-0 z-10 h-2.5" />
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-80">
                  <Image
                    src={img(featured.image)}
                    alt="Close-up of a car body covered in red, yellow and blue Rainbow Shampoo foam"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 pt-8 md:p-10">
                  <h3 className="text-5xl md:text-7xl">{featured.name}</h3>
                  <p className="mt-4 max-w-[52ch] text-lg text-white/85">{featured.description}</p>
                </div>
              </article>
            </Reveal>
          )}
          <Reveal
            as="ul"
            className="grid list-none gap-x-12 md:grid-cols-2 [&>li]:border-t-[3px] [&>li]:border-dashed [&>li]:border-brand-ink/20"
          >
            {rest.map((s) => (
              <li key={s.slug} data-reveal className="flex gap-4 py-5">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-brand-soft sm:size-24">
                  <Image
                    src={img(s.image)}
                    alt={`${s.name} at Speedy Car Wash`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-3xl">{s.name}</h3>
                  <p className="mt-1 text-base text-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Section>
      )}

      <section className="ground-sun py-16 text-center sm:py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-5xl sm:text-6xl md:text-7xl">Not sure which one fits your car?</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg md:text-xl">
            Message us and we will point you to the right service and price.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={settings.whatsappUrl}
              variant="brand"
              icon={<MessageCircle aria-hidden className="size-5" />}
            >
              WhatsApp us
            </Button>
            <Button href="/outlets/" variant="outline" icon={<MapPin aria-hidden className="size-5" />}>
              Find an outlet
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
