import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { PartnersLink } from "@/components/partners/PartnersLink";
import { PromotionBody } from "@/components/pricing/PromotionBody";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Car Wash Member Prices and Savings",
  description:
    "Speedy members pay less on selected car wash services and products. See the normal price, the member price and what you save.",
  alternates: alternatesFor("en", { en: "/promotion/", ms: "/ms/promosi/", zh: "/zh/promotion/" }),
};

export default function PromotionPage() {
  return (
    <>
      <Crumbs lang="en" name="Member prices" path="/promotion/" />
      <PromotionBody lang="en" />
      <PartnersLink lang="en" />
    </>
  );
}
