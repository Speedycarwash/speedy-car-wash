import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "亚庇平价免下车洗车，RM9 起",
  description:
    "沙巴免下车洗车，RM9 起。亚庇与斗亚兰共六家分店，每天早上 8 点至晚上 8 点营业，约 4 分钟完成。",
  alternates: alternatesFor("zh", { en: "/", ms: "/ms/", zh: "/zh/" }),
  openGraph: { locale: "zh_CN", siteName: "Speedy Car Wash", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default function ChineseHubPage() {
  return (
    <div lang="zh-Hans">
      <JsonLd data={breadcrumbSchema([{ name: "首页", path: "/zh/" }])} />
      <HomeBody lang="zh" />
    </div>
  );
}
