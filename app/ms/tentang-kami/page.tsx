import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cuci Kereta Pandu Lalu di Sabah Sejak 2015",
  description: "Speedy Car Wash bermula pada 2015 dan kini mempunyai 6 cawangan pandu lalu berpatutan di Kota Kinabalu, Penampang, Putatan, Tuaran dan Telipok.",
  alternates: alternatesFor("ms", { en: "/about-us/", ms: "/ms/tentang-kami/", zh: "/zh/about-us/" }),
};

export default function TentangKamiPage() {
  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("ms").home, path: ROUTES.ms.home },
          { name: "Tentang Kami", path: "/ms/tentang-kami/" },
        ])}
      />
      <AboutBody lang="ms" />
    </div>
  );
}
