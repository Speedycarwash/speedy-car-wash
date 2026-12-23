import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { PriceBody } from "@/components/pricing/PriceBody";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Car Wash Prices in Sabah from RM9",
  description:
    "Drive-thru car wash from RM9 (small car) and RM11 (big car). Rainbow wash, vacuum, motor wash, wax and polish prices at 6 Sabah outlets.",
  alternates: alternatesFor("en", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
};

export default function ServicesPage() {
  return (
    <>
      <Crumbs lang="en" name="Services & Prices" path="/services/" />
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

      <PriceBody lang="en" />
    </>
  );
}
