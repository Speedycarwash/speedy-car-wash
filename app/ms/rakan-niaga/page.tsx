import type { Metadata } from "next";
import { PartnersBody } from "@/components/partners/PartnersBody";
import { Crumbs } from "@/components/seo/Crumbs";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Diskaun Rakan Niaga Speedy",
  description: "Diskaun untuk ahli app Speedy di kedai rakan niaga, diskaun RM1 cuci kereta untuk ahli rakan niaga, dan promosi resit silang Speedy x Ai-CHA.",
  alternates: alternatesFor("ms", { en: "/partners/", ms: "/ms/rakan-niaga/", zh: "/zh/partners/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630 }] },
};

export default function RakanNiagaPage() {
  return (
    <div lang="ms">
      <Crumbs lang="ms" name="Rakan niaga" path="/ms/rakan-niaga/" />
      <PartnersBody lang="ms" />
    </div>
  );
}
