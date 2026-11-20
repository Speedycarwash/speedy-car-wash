import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { Download, MessageCircle } from "lucide-react";
import { getContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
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
            title: "Member prices on services",
      items: sorted.filter((p) => p.kind === "service"),
    },
    {
      id: "products",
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

      {groups.map((g, i) => {
        const sun = i % 2 === 0;
        return (
          <section
            key={g.id}
            id={g.id}
            className={`${sun ? "ground-sun" : "ground-blue"} py-16 sm:py-20 md:py-28`}
          >
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
              <h2 className="mb-12 max-w-3xl text-5xl sm:text-6xl md:mb-16 md:text-7xl">{g.title}</h2>
              <Reveal as="ul" className="grid list-none gap-x-8 gap-y-9 md:grid-cols-2">
                {g.items.map((p) => (
                  <li key={p.id} className="md:odd:-rotate-[0.6deg] md:even:rotate-[0.6deg]">
                    <MemberCard
                      item={p.item}
                      normalPrice={p.normalPrice}
                      memberPrice={p.memberPrice}
                    />
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="ground-night py-16 text-center sm:py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-6 text-5xl sm:text-6xl md:text-7xl">Become a member</h2>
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
        </div>
      </section>
    </>
  );
}
