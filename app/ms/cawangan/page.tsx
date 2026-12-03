import type { Metadata } from "next";
import { OutletsBody } from "@/components/outlets/OutletsBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";
import ms from "@/content/outlets/ms.json";

const { index } = ms;

export const metadata: Metadata = {
  title: index.title,
  description: index.description,
  alternates: alternatesFor("ms", { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" }),
  openGraph: {
    images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }],
    siteName: "Speedy Car Wash",
    type: "website",
    locale: "ms_MY",
    title: index.title,
    description: index.description,
    url: "/ms/cawangan/",
  },
};

export default function CawanganPage() {
  const L = t("ms");
  const R = ROUTES.ms;
  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: L.home, path: R.home },
          { name: L.outlets, path: R.outlets },
        ])}
      />
      <OutletsBody lang="ms" />
    </div>
  );
}
