import type { Metadata } from "next";
import { PartnersBody } from "@/components/partners/PartnersBody";
import { Crumbs } from "@/components/seo/Crumbs";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Speedy Partner Deals and Discounts",
  description: "Discounts for Speedy app members at partner shops in Sabah, RM1 off a car wash for partner members, and the Speedy x Ai-CHA receipt deal.",
  alternates: alternatesFor("en", { en: "/partners/", ms: "/ms/rakan-niaga/", zh: "/zh/partners/" }),
};

export default function PartnersPage() {
  return (
    <>
      <Crumbs lang="en" name="Partners" path="/partners/" />
      <PartnersBody lang="en" />
    </>
  );
}
