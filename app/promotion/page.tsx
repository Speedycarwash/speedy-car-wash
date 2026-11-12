import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { Download, MessageCircle } from "lucide-react";
import { getContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { MemberCard } from "@/components/pricing/MemberCard";

export const metadata: Metadata = {
  title: "Car Wash Member Prices and Savings",
  description:
    "Speedy members pay less on selected car wash services and products. See the normal price, the member price and what you save.",
  alternates: alternatesFor("en", { en: "/promotion/" }),
};

export default async function PromotionPage() {
  const { promotions, settings } = await getContent();

  const sorted = [...promotions].sort((a, b) => a.sort - b.sort);
  const groups = [
    {
      id: "services",
      eyebrow: "Services",
      title: "Member prices on services",
      items: sorted.filter((p) => p.kind === "service"),
    },
    {
      id: "products",
      eyebrow: "Products",
      title: "Member prices on products",
      items: sorted.filter((p) => p.kind === "product"),
    },
  ].filter((g) => g.items.length > 0);

  const hasStore = Boolean(settings.appStoreUrl || settings.playStoreUrl);

  return (
    <>
      <PageHero
        eyebrow="Member Price"
        title="Save more as a Speedy member."
        intro="Members pay less on selected services and products. Here is every member price next to the normal price."
      />

      {groups.map((g, i) => (
        <Section
          key={g.id}
          id={g.id}
          tone={i % 2 === 0 ? "white" : "soft"}
          eyebrow={g.eyebrow}
          title={g.title}
        >
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p) => (
              <MemberCard
                key={p.id}
                item={p.item}
                normalPrice={p.normalPrice}
                memberPrice={p.memberPrice}
              />
            ))}
          </Reveal>
        </Section>
      ))}

      <Section tone="deep" align="center" title="Become a member">
        {hasStore ? (
          <>
            <p className="mx-auto mb-6 max-w-xl text-lg text-white/85">
              Get the Speedy app to unlock member prices.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              {settings.appStoreUrl && (
                <Button
                  href={settings.appStoreUrl}
                  variant="sun"
                  icon={<Download aria-hidden className="size-5" />}
                >
                  Download on the App Store
                </Button>
              )}
              {settings.playStoreUrl && (
                <Button
                  href={settings.playStoreUrl}
                  variant={settings.appStoreUrl ? "ghost" : "sun"}
                  icon={<Download aria-hidden className="size-5" />}
                >
                  Get it on Google Play
                </Button>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="mx-auto mb-6 max-w-xl text-lg text-white/85">
              Member prices are for Speedy app members. Ask our team at any outlet or WhatsApp us
              to get started.
            </p>
            <div className="flex justify-center">
              <Button
                href={settings.whatsappUrl}
                variant="sun"
                icon={<MessageCircle aria-hidden className="size-5" />}
              >
                WhatsApp us
              </Button>
            </div>
          </>
        )}
      </Section>
    </>
  );
}
