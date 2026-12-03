import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PriceBody } from "@/components/pricing/PriceBody";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Harga Cuci Kereta Pandu Lalu dari RM9",
  description:
    "Senarai harga Speedy Car Wash di Sabah: cuci kereta dari RM9, vakum, cuci motosikal, lilin, penggilap dan servis tambahan. Semak saiz kereta anda.",
  alternates: alternatesFor("ms", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

export default function HargaPage() {
  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Utama", path: "/ms/" },
          { name: "Harga", path: "/ms/harga/" },
        ])}
      />
      <PageHero
        eyebrow="Harga"
        title="Harga jujur. Tiada kejutan."
        intro="Cuci kereta dari RM9. Semak saiz kereta anda, pilih servis dan tahu harganya sebelum masuk."
      >
        <div className="mt-6">
          <Button href="#products" variant="ghost">
            Karpet, fogging, Dr Fresh & bateri
          </Button>
        </div>
      </PageHero>

      <PriceBody lang="ms" />
    </div>
  );
}
