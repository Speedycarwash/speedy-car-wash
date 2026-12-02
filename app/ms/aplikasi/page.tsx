import type { Metadata } from "next";
import { AppPage } from "@/components/app/AppPage";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "App Speedy Car Wash 2.0: Ganjaran, Cash Back & Cuci Percuma",
  description:
    "Muat turun app Speedy Car Wash 2.0: cucian biasa percuma untuk tambah nilai pertama RM10, mata ganjaran, cash back, spin wheel, baucer dan lebih banyak lagi.",
  alternates: alternatesFor("ms", { en: "/mobile-app/", ms: "/ms/aplikasi/", zh: "/zh/mobile-app/" }),
  openGraph: { locale: "ms_MY" },
};

export default function AplikasiPage() {
  return <AppPage lang="ms" />;
}
