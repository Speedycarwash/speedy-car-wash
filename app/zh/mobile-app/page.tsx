import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { AppPage } from "@/components/app/AppPage";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Speedy Car Wash 应用 2.0：积分、现金回赠与免费洗车",
  description:
    "下载 Speedy Car Wash 应用 2.0：首次充值 RM10 即送免费普通洗车，另有奖励积分、现金回赠、幸运转盘、礼券等。",
  alternates: alternatesFor("zh", { en: "/mobile-app/", ms: "/ms/aplikasi/", zh: "/zh/mobile-app/" }),
  openGraph: { locale: "zh_CN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default function MobileAppPageZh() {
  return (
    <>
      <Crumbs lang="zh" name="Speedy 应用" path="/zh/mobile-app/" />
      <AppPage lang="zh" />
    </>
  );
}
