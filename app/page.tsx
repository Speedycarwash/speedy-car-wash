import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: alternatesFor("en", { en: "/", ms: "/ms/", zh: "/zh/" }),
};

export default function Home() {
  return <HomeBody lang="en" />;
}
