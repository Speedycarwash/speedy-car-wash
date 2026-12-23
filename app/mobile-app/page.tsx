import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { AppPage } from "@/components/app/AppPage";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Speedy App: Rewards & Free Wash",
  description:
    "Download the Speedy Car Wash app 2.0: a free Normal Wash on your first RM10 top-up, reward points, cash back, spin wheel, vouchers and more.",
  alternates: alternatesFor("en", { en: "/mobile-app/", ms: "/ms/aplikasi/", zh: "/zh/mobile-app/" }),
};

export default function MobileAppPage() {
  return (
    <>
      <Crumbs lang="en" name="Speedy app" path="/mobile-app/" />
      <AppPage lang="en" />
    </>
  );
}
