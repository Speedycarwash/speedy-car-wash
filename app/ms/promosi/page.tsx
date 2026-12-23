import type { Metadata } from "next";
import { PartnersLink } from "@/components/partners/PartnersLink";
import { PromotionBody } from "@/components/pricing/PromotionBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Harga Ahli & Promosi Cuci Kereta",
  description: "Ahli Speedy membayar lebih murah untuk servis dan produk terpilih. Lihat harga biasa, harga ahli dan jumlah penjimatan.",
  alternates: alternatesFor("ms", { en: "/promotion/", ms: "/ms/promosi/", zh: "/zh/promotion/" }),
};

export default function PromosiPage() {
  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("ms").home, path: ROUTES.ms.home },
          { name: "Promosi", path: "/ms/promosi/" },
        ])}
      />
      <PromotionBody lang="ms" />
      <PartnersLink lang="ms" />
    </div>
  );
}
