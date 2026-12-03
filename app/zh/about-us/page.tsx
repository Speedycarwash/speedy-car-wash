import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "沙巴免下车洗车，始于 2015 年",
  description: "Speedy Car Wash 创立于 2015 年，现于亚庇、兵南邦、普达丹、斗亚兰及特里波经营 6 家实惠的免下车洗车分店。",
  alternates: alternatesFor("zh", { en: "/about-us/", ms: "/ms/tentang-kami/", zh: "/zh/about-us/" }),
};

export default function ZhAboutPage() {
  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("zh").home, path: ROUTES.zh.home },
          { name: "关于我们", path: "/zh/about-us/" },
        ])}
      />
      <AboutBody lang="zh" />
    </div>
  );
}
