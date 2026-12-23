import type { Metadata } from "next";
import { PartnersLink } from "@/components/partners/PartnersLink";
import { PromotionBody } from "@/components/pricing/PromotionBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "洗车会员价与优惠",
  description: "Speedy 会员享有指定洗车服务与产品优惠。查看原价、会员价及可省金额。",
  alternates: alternatesFor("zh", { en: "/promotion/", ms: "/ms/promosi/", zh: "/zh/promotion/" }),
};

export default function ZhPromotionPage() {
  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("zh").home, path: ROUTES.zh.home },
          { name: "优惠", path: "/zh/promotion/" },
        ])}
      />
      <PromotionBody lang="zh" />
      <PartnersLink lang="zh" />
    </div>
  );
}
