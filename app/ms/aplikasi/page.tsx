import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { AppPage } from "@/components/app/AppPage";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "App Speedy: Ganjaran & Cuci Percuma",
  description:
    "Muat turun app Speedy Car Wash 2.0: cucian biasa percuma untuk tambah nilai pertama RM10, mata ganjaran, cash back, spin wheel, baucer dan lebih banyak lagi.",
  alternates: alternatesFor("ms", { en: "/mobile-app/", ms: "/ms/aplikasi/", zh: "/zh/mobile-app/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default function AplikasiPage() {
  return (
    <>
      <Crumbs lang="ms" name="App Speedy" path="/ms/aplikasi/" />
      <AppPage lang="ms" />
    </>
  );
}
