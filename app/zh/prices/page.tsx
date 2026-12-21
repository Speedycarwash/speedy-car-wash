import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PriceBody } from "@/components/pricing/PriceBody";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "免下车洗车价格，RM9 起",
  description:
    "Speedy Car Wash 沙巴价格表：洗车 RM9 起，另有吸尘、摩托车清洗、打蜡、抛光及其他附加服务。先确认您的车型。",
  alternates: alternatesFor("zh", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
  openGraph: { locale: "zh_CN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default function PricesPageZh() {
  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: "首页", path: "/zh/" },
          { name: "价格", path: "/zh/prices/" },
        ])}
      />
      <PageHero
        eyebrow="价格"
        title="价格透明，没有意外。"
        intro="洗车 RM9 起。先确认您的车型，选好服务，进场前就知道价格。"
      >
        <div className="mt-6">
          <Button href="#products" variant="ghost">
            脚垫、雾化消毒、Dr Fresh 与电池
          </Button>
        </div>
      </PageHero>

      <PriceBody lang="zh" />
    </div>
  );
}
