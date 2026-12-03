import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "联系沙巴洗车：WhatsApp 与电话",
  description: "通过 WhatsApp 016-583 5885、分店电话或电邮联系 Speedy Car Wash。沙巴 6 家分店每日早上8点至晚上8点营业。",
  alternates: alternatesFor("zh", { en: "/contacts/", ms: "/ms/hubungi/", zh: "/zh/contacts/" }),
};

export default function ZhContactsPage() {
  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("zh").home, path: ROUTES.zh.home },
          { name: "联系", path: "/zh/contacts/" },
        ])}
      />
      <ContactBody lang="zh" />
    </div>
  );
}
