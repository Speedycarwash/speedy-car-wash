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
import { callLines } from "@/lib/phones";

export const metadata: Metadata = {
  title: "Car Wash Prices in Sabah from RM9",
  description:
    "Drive-thru car wash from RM9 (small car) and RM11 (big car). Rainbow wash, vacuum, motor wash, wax and polish prices at 6 Sabah outlets.",
  alternates: alternatesFor("en", { en: "/services/", ms: "/ms/harga/" }),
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
  const { prices, services, settings, outlets } = await getContent();

  const groups = ORDER.map((c) => ({
    ...c,
    items: prices.filter((p) => p.category === c.id).sort((a, b) => a.sort - b.sort),
  })).filter((g) => g.items.length > 0);

  const infos = [...services].sort((a, b) => a.sort - b.sort);

  return (
    <>
      <PageHero
        eyebrow="Services & Prices"
        title="Honest prices. No surprises."
        intro="Car wash from RM9. Check your car size, find your service, and know the price before you drive in."
      />

      <Section
        tone="white"
        eyebrow="Car size guide"
        title="Which size is your car?"
        intro="Prices depend on your car size. Match your car below, then read the price list."
      >
        <SizeGuide />
      </Section>

      <Section
        tone="soft"
        eyebrow="Price list"
        title="Everything, with the price"
        className="pt-16 md:pt-24"
      >
        <CategoryNav items={groups.map(({ id, label }) => ({ id, label }))} />
        <div className="space-y-12 md:space-y-14">
          {groups.map((g) => (
            <PriceGroup
              key={g.id}
              id={g.id}
              label={g.label}
              items={g.items}
              callLines={callLines(outlets)}
            />
          ))}
        </div>
      </Section>

      {infos.length > 0 && (
        <Section
          tone="white"
          eyebrow="Good to know"
          title="What each service does"
        >
          <Reveal as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {infos.map((s) => (
              <li
                key={s.slug}
                data-reveal
                className="overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line"
              >
                <div className="relative aspect-[16/10] bg-brand-soft">
                  <Image
                    src={img(s.image)}
                    alt={`${s.name} at Speedy Car Wash`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl">{s.name}</h3>
                  <p className="mt-2 text-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Section>
      )}

      <Section tone="deep" align="center" title="Not sure which one fits your car?" intro="Message us and we will point you to the right service and price.">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp us
          </Button>
          <Button
            href="/outlets/"
            variant="ghost"
            icon={<MapPin aria-hidden className="size-5" />}
          >
            Find an outlet
          </Button>
        </div>
      </Section>
    </>
  );
}
