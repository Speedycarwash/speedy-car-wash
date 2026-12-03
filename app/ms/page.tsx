import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cuci Kereta Murah Kota Kinabalu, Pandu Lalu dari RM9",
  description:
    "Cuci kereta pandu lalu di Sabah dari RM9. Enam cawangan sekitar Kota Kinabalu dan Tuaran, buka setiap hari 8 pagi hingga 8 malam. Lebih kurang 4 minit.",
  alternates: alternatesFor("ms", { en: "/", ms: "/ms/", zh: "/zh/" }),
  openGraph: { locale: "ms_MY", siteName: "Speedy Car Wash", type: "website", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

export default function MalayHubPage() {
  return (
    <div lang="ms">
      <JsonLd data={breadcrumbSchema([{ name: "Utama", path: "/ms/" }])} />
      <HomeBody lang="ms" />
    </div>
  );
}
