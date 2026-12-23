import type { Metadata } from "next";
import { PartnersBody } from "@/components/partners/PartnersBody";
import { Crumbs } from "@/components/seo/Crumbs";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Speedy 合作优惠与折扣",
  description: "Speedy 应用会员在合作商家享折扣，合作商家会员洗车减 RM1，以及 Speedy x Ai-CHA 收据互惠活动。",
  alternates: alternatesFor("zh", { en: "/partners/", ms: "/ms/rakan-niaga/", zh: "/zh/partners/" }),
  openGraph: { locale: "zh_CN", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function ZhPartnersPage() {
  return (
    <div lang="zh-Hans">
      <Crumbs lang="zh" name="合作伙伴" path="/zh/partners/" />
      <PartnersBody lang="zh" />
    </div>
  );
}
