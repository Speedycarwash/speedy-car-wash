import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES, t } from "@/lib/i18n";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hubungi Cuci Kereta Sabah: WhatsApp & Telefon",
  description: "Hubungi Speedy Car Wash melalui WhatsApp 016-583 5885, telefon cawangan atau e-mel. Buka setiap hari 8 pagi hingga 8 malam di 6 cawangan di Sabah.",
  alternates: alternatesFor("ms", { en: "/contacts/", ms: "/ms/hubungi/", zh: "/zh/contacts/" }),
};

export default function HubungiPage() {
  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: t("ms").home, path: ROUTES.ms.home },
          { name: "Hubungi", path: "/ms/hubungi/" },
        ])}
      />
      <ContactBody lang="ms" />
    </div>
  );
}
