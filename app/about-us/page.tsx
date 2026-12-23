import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Drive-Thru Car Wash in Sabah Since 2015",
  description:
    "Speedy Car Wash started in 2015 and now runs 6 affordable drive-thru outlets across Kota Kinabalu, Penampang, Putatan, Tuaran and Telipok.",
  alternates: alternatesFor("en", { en: "/about-us/", ms: "/ms/tentang-kami/", zh: "/zh/about-us/" }),
};

export default function AboutPage() {
  return (
    <>
      <Crumbs lang="en" name="About us" path="/about-us/" />
      <AboutBody lang="en" />
    </>
  );
}
