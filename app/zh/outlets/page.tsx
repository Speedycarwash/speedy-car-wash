import type { Metadata } from "next";
import { OutletsBody } from "@/components/outlets/OutletsBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";
import zh from "@/content/outlets/zh.json";

const { index } = zh;

export const metadata: Metadata = {
  title: index.title,
  description: index.description,
  alternates: alternatesFor("zh", { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" }),
  openGraph: {
    siteName: "Speedy Car Wash",
    type: "website",
    locale: "zh_CN",
    title: index.title,
    description: index.description,
    url: "/zh/outlets/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }],
  },
};

export default function OutletsPageZh() {
  const L = t("zh");
  const R = ROUTES.zh;
  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: L.home, path: R.home },
          { name: L.outlets, path: R.outlets },
        ])}
      />
      <OutletsBody lang="zh" />
    </div>
  );
}
